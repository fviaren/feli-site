// Saves the resume PDFs from the print page (/resume/print), so the PDF
// always has the same words as the site. Run with `npm run export:resume`.
//
// 1. Builds the site and serves it on a port of its own
// 2. Checks that every column of every page fits; if one doesn't, it stops
//    and writes nothing
// 3. Saves the public PDF, without an email, to public/, for each released
//    language
// 4. If .env.resume sets RESUME_EMAIL, saves a private copy with the email
//    to a folder outside the repository (RESUME_PRIVATE_DIR, or
//    ../feli-site-private)
import { type ChildProcess, spawn, spawnSync } from "node:child_process";
import { mkdir, writeFile } from "node:fs/promises";
import { createServer } from "node:net";
import path from "node:path";
import { chromium, type Page } from "@playwright/test";
import { LOCALES, type Locale } from "../src/content/locale.ts";
import { RESUME_PDF } from "../src/content/resume-pdf.ts";
import {
  describeOverflows,
  isInside,
  type SheetMeasure,
} from "./resume-checks.mts";

const ROOT = path.resolve(import.meta.dirname, "..");
const NEXT = path.join(ROOT, "node_modules", "next", "dist", "bin", "next");

const email = process.env.RESUME_EMAIL?.trim();
const privateDir = path.resolve(
  ROOT,
  process.env.RESUME_PRIVATE_DIR ?? "../feli-site-private",
);

// The site is built and served without the RESUME_ variables, so nothing in
// it can read the email, and without VERCEL_ENV, so it has only the
// released languages, like the live site
const siteEnv = {
  ...Object.fromEntries(
    Object.entries(process.env).filter(
      ([name]) => !name.startsWith("RESUME_") && name !== "VERCEL_ENV",
    ),
  ),
  NODE_ENV: "production",
} satisfies NodeJS.ProcessEnv;

type PdfFile = { path: string; data: Buffer };

const printPath = (lang: Locale) =>
  lang === "en" ? "/resume/print" : `/${lang}/resume/print`;

// A port no one is using, picked by the system. A fixed one can be taken
// by another project's server, and the export would then measure and
// print that server's pages
const findFreePort = (): Promise<number> =>
  new Promise((resolve, reject) => {
    const probe = createServer();
    probe.once("error", reject);
    probe.listen(0, () => {
      const address = probe.address();
      probe.close(() =>
        typeof address === "object" && address
          ? resolve(address.port)
          : reject(new Error("Couldn't find a free port.")),
      );
    });
  });

// Node itself rather than npx, so stopping this process stops the server;
// on Windows, stopping npx can leave the server behind on the port. Ready
// only when this server says so, not when something answers on the port
const startServer = (port: number): Promise<ChildProcess> =>
  new Promise((resolve, reject) => {
    const server = spawn(
      process.execPath,
      [NEXT, "start", "--port", `${port}`],
      {
        cwd: ROOT,
        env: siteEnv,
        stdio: ["ignore", "pipe", "inherit"],
      },
    );
    const timeout = setTimeout(() => {
      server.kill();
      reject(new Error("The server wasn't ready after 60 seconds."));
    }, 60_000);

    server.stdout.on("data", (chunk: Buffer) => {
      if (chunk.toString().includes("Ready")) {
        clearTimeout(timeout);
        resolve(server);
      }
    });
    server.once("exit", (code) => {
      clearTimeout(timeout);
      reject(
        new Error(`The server stopped before it was ready (code ${code}).`),
      );
    });
  });

// Runs in the browser. Each sheet is an A4 page that hides what doesn't
// fit, so each column's content plus its bottom padding has to end within
// it. The same measurement as the e2e test in resume-print.spec.ts
const measure = (page: Page): Promise<SheetMeasure[]> =>
  page.evaluate(() =>
    [...document.querySelectorAll("main > div")].map((sheet) => {
      const { top, height } = sheet.getBoundingClientRect();
      const columns = [...sheet.querySelectorAll(":scope > div > div")].map(
        (column) => {
          const contentBottom = Math.max(
            ...[...column.children].map(
              (child) => child.getBoundingClientRect().bottom,
            ),
          );
          const padding = parseFloat(getComputedStyle(column).paddingBottom);

          return Math.ceil(contentBottom + padding - top);
        },
      );

      return { height: Math.round(height), columns };
    }),
  );

// The email goes first among the header's links, as on a CV sent directly
const addEmail = (page: Page, address: string) =>
  page.evaluate((address) => {
    const links = document.querySelector("main header ul");

    if (!links) {
      throw new Error("Couldn't find the links in the resume's header.");
    }

    const item = document.createElement("li");
    const link = document.createElement("a");
    link.href = `mailto:${address}`;
    link.textContent = address;
    item.append(link);
    links.prepend(item);
  }, address);

const printPdf = (page: Page) =>
  page.pdf({
    width: "210mm",
    height: "297mm",
    printBackground: true,
    margin: { top: "0", right: "0", bottom: "0", left: "0" },
  });

const exportPdfs = async (baseUrl: string): Promise<PdfFile[]> => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const files: PdfFile[] = [];
  const problems: string[] = [];

  try {
    for (const lang of LOCALES) {
      await page.goto(baseUrl + printPath(lang));
      await page.evaluate(() => document.fonts.ready);

      problems.push(...describeOverflows(lang, await measure(page)));
      files.push({
        path: path.join(ROOT, "public", RESUME_PDF[lang]),
        data: await printPdf(page),
      });

      if (email) {
        await addEmail(page, email);
        problems.push(
          ...describeOverflows(`${lang} with email`, await measure(page)),
        );
        files.push({
          path: path.join(privateDir, RESUME_PDF[lang]),
          data: await printPdf(page),
        });
      }
    }
  } finally {
    await browser.close();
  }

  if (problems.length > 0) {
    throw new Error(
      `Some text doesn't fit, so no PDF was saved:\n${problems.join("\n")}`,
    );
  }

  return files;
};

const main = async () => {
  if (email && isInside(privateDir, ROOT)) {
    throw new Error(
      `RESUME_PRIVATE_DIR (${privateDir}) is inside the repository. The PDFs with the email have to go somewhere git can't pick them up.`,
    );
  }

  console.log("Building the site…");
  const build = spawnSync(process.execPath, [NEXT, "build"], {
    cwd: ROOT,
    env: siteEnv,
    stdio: "inherit",
  });
  if (build.status !== 0) {
    throw new Error("The build failed.");
  }

  const port = await findFreePort();
  const server = await startServer(port);
  try {
    const files = await exportPdfs(`http://localhost:${port}`);

    if (email) {
      await mkdir(privateDir, { recursive: true });
    }
    for (const file of files) {
      await writeFile(file.path, file.data);
      console.log(`Saved ${path.relative(process.cwd(), file.path)}`);
    }
    if (!email) {
      console.log(
        "No RESUME_EMAIL in .env.resume, so only the public PDFs were saved.",
      );
    }
  } finally {
    server.kill();
  }
};

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
