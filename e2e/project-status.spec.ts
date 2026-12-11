import { expect, test } from "@playwright/test";

const LABEL = "In development";

test("only the project in development is labelled on the projects page", async ({
  page,
}) => {
  await page.goto("/projects");
  const card = (title: string) =>
    page
      .getByRole("listitem")
      .filter({ has: page.getByRole("link", { name: title }) });

  await expect(
    card("Ombukeep").getByText(LABEL, { exact: true }),
  ).toBeVisible();
  await expect(
    card("This website").getByText(LABEL, { exact: true }),
  ).toHaveCount(0);
});

test("a project in development says so on its page", async ({ page }) => {
  await page.goto("/projects/ombukeep");

  await expect(
    page.getByRole("main").getByText(LABEL, { exact: true }),
  ).toBeVisible();
});

test("a finished project has no status label", async ({ page }) => {
  await page.goto("/projects/this-website");

  await expect(
    page.getByRole("main").getByText(LABEL, { exact: true }),
  ).toHaveCount(0);
});
