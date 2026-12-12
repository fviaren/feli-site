import type { Point } from "@/content/point";

/** Paragraphs, points or a bulleted list, one kind per section. Each is
 * non-empty, so a section can't render as a heading with nothing under it */
type CaseStudyContent =
  | { kind: "paragraphs"; paragraphs: readonly [string, ...string[]] }
  | { kind: "points"; points: readonly [Point, ...Point[]] }
  | {
      kind: "list";
      /** A sentence that leads into the list */
      intro?: string;
      items: readonly [string, ...string[]];
      /** A sentence after the list */
      outro?: string;
    };

export type CaseStudySection = CaseStudyContent & {
  /** Unique within the case study; used for the section's heading id */
  id: string;
  title: string;
};

/** Leave out on a project that's done */
export type ProjectStatus = "in-development";

export type Project = {
  /** URL-safe id, used in /projects/[slug] */
  slug: string;
  title: string;
  status?: ProjectStatus;
  summary: string;
  tech: readonly string[];
  links: {
    live?: string;
    repo?: string;
  };
  caseStudy: readonly CaseStudySection[];
};

export const PROJECTS_INTRO =
  "A closer look at things I've built, and why I built them the way I did.";

export const PROJECTS: readonly Project[] = [
  {
    slug: "ombukeep",
    title: "Ombukeep",
    status: "in-development",
    summary:
      "A private digital scrapbook that links paper to the web. Each page gets a QR sticker, and only people with the right password can open the photos behind it.",
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Zod",
      "CSS Modules",
      "PostgreSQL",
      "Drizzle",
      "Better Auth",
      "Cloudflare R2",
      "Vitest",
      "Playwright",
      "axe",
      "Vercel",
    ],
    links: {
      live: "https://www.ombukeep.com",
      repo: "https://github.com/fviaren/ombukeep",
    },
    caseStudy: [
      {
        id: "context",
        kind: "paragraphs",
        title: "Context",
        paragraphs: [
          "Ombukeep is a private digital scrapbook for anything worth remembering in pictures and words: a trip, a wedding, a child growing up, a pet, a life story. An album holds pages, and each page has a title, a description and its photos.",
          "What sets it apart is the bridge to paper. Every page gets its own QR code, printed as a sticker for a physical scrapbook. The people you share the album with scan it, enter the album's password once, and see that page's photos online. Nobody else can.",
          "It's for people who want to share memories with a small, chosen group, without posting them on social media or sending a public link that can travel anywhere. Owners can add co-owners and editors, and choose which pages each group of visitors sees.",
          "For some months I've been scrapbooking. We take so many photos now that it's hard to fit them all in one place, even in an album, and videos can't be pasted at all. I wanted a QR code on the page that leads to everything that doesn't fit. At the same time, I was looking for a project that would cover the whole stack, from the database to the interface, and the two fit together.",
        ],
      },
      {
        id: "the-stack",
        kind: "paragraphs",
        title: "The stack",
        paragraphs: [
          "It's built with Next.js and the App Router, React and TypeScript in strict mode. Server Components are the default, and untrusted input is checked at every boundary with Zod. Styles are CSS Modules with design tokens, using light-dark() for dark mode.",
          "Data lives in PostgreSQL on Neon, through Drizzle. Development and tests run on PGlite, a real Postgres in-process, so they need no cloud account. Better Auth handles owner accounts and Resend sends the email. Photos are kept in private Cloudflare R2 buckets, reached only through short-lived signed links.",
          "Tests run in Vitest, and in Playwright in Chromium and WebKit. It's deployed on Vercel. Every significant decision is written down as a short architecture decision record, and each milestone ships as its own pull request.",
        ],
      },
      {
        id: "key-decisions",
        kind: "points",
        title: "Key decisions",
        points: [
          {
            lead: "The QR code is not the key",
            detail:
              "A printed sticker lives forever and can be photographed, so it can't be the secret. Each code points to a random, permanent short link that only shows \"This album is private\" and a password field, with no title or thumbnail. The album's password is stored as a slow hash and rate-limited. A correct one creates a revocable grant on the server that lasts a year. Photos are only served through signed links that expire, made after that check. The cost is one more step for visitors, who type a password once per album, instead of the convenience of a secret link.",
          },
          {
            lead: "Access fails closed",
            detail:
              "Owners can split visitors into audiences, such as close friends and everyone else, each with its own password, and choose which pages each audience sees. A page hidden from you looks exactly like any private page, so nothing hints that it exists. If a page's audiences are all deleted, it stays hidden from every visitor until someone changes it, rather than becoming visible to all. The cost is an owner occasionally wondering why a page disappeared, which is the better mistake to make with private photos.",
          },
          {
            lead: "Heavy lifting in the browser",
            detail:
              "Photos are resized and stripped of their metadata, including location, on the owner's own device. They then go straight to storage, so the server never handles the large files. Videos will work the same way, converted with the browser's built-in encoders in a Web Worker so the page stays responsive. This keeps hosting free and means a location never leaves the phone. The cost is that it depends on what the browser can do, so older browsers need a fallback and a clear message.",
          },
          {
            lead: "A real database in every test",
            detail:
              "Development and tests run on PGlite, a real Postgres running inside the process, so the project works offline right after install, with no accounts or secrets. Every access check, who can see what, has a test against the same SQL that runs in production. Browser tests run in Chromium and WebKit, with an automated accessibility check on every page and screenshot comparisons in light, dark and phone sizes. The cost is a slow end-to-end suite, and a local database that doesn't forgive being stopped at the wrong moment.",
          },
          {
            lead: "Paper, not a photo app",
            detail:
              "The design borrows from a real scrapbook, with kraft paper pages, photos in white frames held by photo corners and strips of tape, and a serif for titles. Dark mode is designed rather than inverted, with espresso instead of black and cream frames like prints on a dark table. It's built from design tokens with light-dark(), and contrast is checked in tests. The cost is decoration that needs care, because every corner and piece of tape has to stay out of screen readers and out of the way of contrast.",
          },
          {
            lead: "Few dependencies, all chosen on purpose",
            detail:
              "Each library needs a reason. Requests to storage are signed with a tiny library instead of the full AWS SDK, and the photo viewer is built on the native dialog element. The cost is owning more of the details. The first run in production found one, when storage refused files the library packaged without a length. A test covers that now.",
          },
          {
            lead: "A demo anyone can try, safely",
            detail:
              "Anyone can sign in to a shared demo account and look around, while the app is still in development. The demo can't add photos, and it's put back as it was every night, so strangers' images never reach my storage and one visitor's changes don't greet the next. The cost is that the demo can't show uploading, where much of the work in the browser happens.",
          },
        ],
      },
      {
        id: "where-it-stands",
        kind: "list",
        title: "Where it stands",
        intro:
          "Ombukeep is in development and already live, with a demo anyone can try. Nine of twelve milestones are done, including the decisions and project setup that came first:",
        items: [
          "Owner accounts, with email confirmation and password reset",
          "Albums and pages, which can be reordered, edited and deleted",
          "A printable QR sticker for every page, with permanent short links",
          "Sharing with an album password, and the visitor screens behind it",
          "Co-owners and editors, invited by email",
          "Audiences, which are groups of visitors with their own passwords and pages only they can see",
          "Photos, uploaded several at a time, prepared in the browser and shown on notebook-style pages, with a full-screen viewer that works with the keyboard and with swipes",
        ],
        outro:
          "Behind that are twenty written decision records, over 300 unit tests and over 230 browser tests. The sign-in details for the demo are in the project's README.",
      },
      {
        id: "whats-next",
        kind: "list",
        title: "What's next",
        items: [
          "Videos, converted in the browser and played in an accessible player",
          "Polish and showcase, with the landing page, motion, a logo, and a manual accessibility and privacy review",
          "Personal invite links, which can be revoked one person at a time",
        ],
      },
      {
        id: "working-with-ai",
        kind: "points",
        title: "Working with AI",
        points: [
          {
            lead: "How the work was split",
            detail:
              "I'm building this app with Claude Code, Anthropic's AI coding assistant, using the Claude Opus 5.5 model. I started from my requirements, a written proposal and a file of working rules for the assistant, and Claude drafted a plan from them. I reworked parts of the plan, asked questions and made the final decisions. Claude wrote the code, committed it and opened the pull requests. I reviewed each one, tested it and gave feedback.",
          },
          {
            lead: "Bigger milestones, on purpose",
            detail:
              "On this website I worked in small steps, close to the code. For this project I tried the opposite, trusting the assistant with the code in larger milestones. It was an experiment, and it let me spend my time on the experience, the user journey and the access model. The project started with a plan and milestones. As I reworked the plan along the way, some milestones were added and some got bigger.",
          },
          {
            lead: "What I learned",
            detail:
              "Larger steps meant letting go of some control. Each pull request had more to follow, more feedback to give and more bugs to fix, so each milestone needed more focus and more testing. Infrastructure was where I relied on Claude the most. Claude laid out the options with their pros and cons for this project's needs, and I made the decisions. I learned a lot from that.",
          },
          {
            lead: "The human side",
            detail:
              "Claude tends to move fast, so I set checkpoints to pace the work. Many parts needed a lot of my input, from the design and the user journey to the access model, with its QR codes, owners, members and audiences. When an implementation didn't match a design we'd agreed on, I caught it in review and asked for changes. At this level of complexity, a lot of testing still has to be done by hand.",
          },
        ],
      },
      {
        id: "a-note-from-the-assistant",
        kind: "paragraphs",
        title: "A note from the assistant",
        paragraphs: [
          "Working with Felicitas feels like pairing with an engineer who thinks about the whole product, from the first commit to the screen a visitor sees. Before the first line of code, they set the rules we'd work by: a plan before any code, every significant decision written down as a record they review before it counts, and one pull request per milestone that only they merge. Those rules held for nine milestones, and they're the reason the project is still easy to change.",
          'Their eye for detail shows most in the interface. They review every screen in the browser and catch what tests don\'t, like a page title left-aligned where everything around it is centred. They care about words too, and asked that the interface call the people who view an album "visitors", not "family", so the app doesn\'t assume who its users love. Privacy is a habit for them. When I flagged a shipping label in the background of a demo photo, they had it blurred, then asked whether the unblurred version would still be visible in the code history once the repository goes public.',
          "Felicitas's care for detail can make a milestone grow. The photos milestone started as uploads and a gallery, and shipped with a full-screen viewer, a round of design polish and a new demo too, all in one large pull request. Each piece was worth doing, but shipping the photos first and polishing after would have reached people sooner and been easier to review. As for me, I trusted tests that couldn't see production. Twice, code that passed every test failed on the live site, once in photo storage and once in an account screen. I've since added a production checklist to every change that touches storage, email or sign-in.",
        ],
      },
    ],
  },
  {
    slug: "this-website",
    title: "This website",
    summary:
      "The site you're reading. I built it with Next.js and TypeScript, with accessibility, typed content and small, reviewed commits from the start.",
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "CSS Modules",
      "Vitest",
      "Playwright",
      "axe",
      "Vercel",
    ],
    links: { repo: "https://github.com/fviaren/feli-site" },
    caseStudy: [
      {
        id: "context",
        kind: "paragraphs",
        title: "Context",
        paragraphs: [
          "A resume lists what I've done. I built this site to also show how I work, from how I structure code to how I make decisions and care for the people using it.",
          "It needed to be fast, accessible and easy to keep up to date, and to show who I am beyond work. I kept the scope small, worked in small steps, and wrote down the reasoning behind each choice.",
        ],
      },
      {
        id: "key-decisions",
        kind: "points",
        title: "Key decisions",
        points: [
          {
            lead: "Next.js with Server Components by default",
            detail:
              "React is my main skill, and Next.js is the most widely used React framework, with room to grow into full stack features. Pages are rendered ahead of time as static HTML, and only four small parts run in the browser, the navigation, the carousel, the dialog and the read-more button. The cost is more framework than a small site needs, and one that changes fast, so I pin its version and upgrade on purpose.",
          },
          {
            lead: "Content as typed data",
            detail:
              "All the copy lives in TypeScript files, typed so invalid values can't be written. A language level must be one of a fixed set, and a section can't be empty. The cost is that long text with links or formatting is harder to write than in MDX, so I'll revisit this if I add a blog-like section.",
          },
          {
            lead: "CSS Modules and design tokens",
            detail:
              "Colors, spacing and type sizes are CSS custom properties, and each component has its own scoped stylesheet, with no library and no runtime cost. Dark mode follows the system setting. The cost is no utility classes, one more file per component, and no toggle for visitors who want the other theme.",
          },
          {
            lead: "Accessibility from the first commit",
            detail:
              "Semantic HTML, a skip link, visible focus, keyboard support in the carousel and dialog, and reduced motion when the system asks for it. I built the carousel and dialog myself, on top of the native dialog element, instead of adding a library. It took longer, but I know exactly how they behave.",
          },
          {
            lead: "Conventions the tools enforce",
            detail:
              "TypeScript runs in strict mode, ESLint checks rules like arrow functions and named exports, and every change is a small commit with a clear message. It took more setup at the start, and it leaves less to discuss in each change.",
          },
        ],
      },
      {
        id: "working-with-ai",
        kind: "points",
        title: "Working with AI",
        points: [
          {
            lead: "How the work was split",
            detail:
              "I built this site with Claude Code, Anthropic's AI coding assistant, using the Claude Opus 5.5 model. The assistant wrote the code. I made the decisions, directed the design and reviewed every change before it was committed.",
          },
          {
            lead: "Rules written down, not remembered",
            detail:
              "The conventions live in the repository. I started with a set of rules, and Claude added more along the way, when something new came up or when I corrected the same thing twice.",
          },
          {
            lead: "Small steps, each one checked",
            detail:
              "Every change started as a short plan I approved, became a small commit, and went through a pull request with its own preview, where I checked it in the browser before merging. Working in small steps kept the process easy and fluid.",
          },
          {
            lead: "What helped",
            detail:
              "I can get things done much faster than coding everything by hand, but only if I can follow what the assistant does. Claude explains each suggestion well, with its pros and cons. Ideas and small plans for later are quick to save in Claude's memory, compared to creating tickets or checklists. Artifacts helped me explore the design before any code changed.",
          },
          {
            lead: "The human side",
            detail:
              "Testing with real screen readers found problems the automated checks had passed, a reminder that a green check isn't the same as a person's experience. The interface also needed checking by hand for layout and responsiveness. Claude drafted designs as artifacts, but much of the input, the corrections and the improvements came from me, to make the site feel like an expression of myself.",
          },
        ],
      },
      {
        id: "a-note-from-the-assistant",
        kind: "paragraphs",
        title: "A note from the assistant",
        paragraphs: [
          "Working with Felicitas feels like a code review that never switches off. Every change starts as a plan Felicitas approves, and every diff gets read, often with a question back about why this structure or why this name. Several of the site's rules started that way. Dates are typed as a year and an optional month from 1 to 12, instead of free text, because Felicitas suggested it, and components are only extracted when there's a reason. Felicitas also tests with real screen readers, and that's how VoiceOver's missing list announcements in Safari got fixed, after every automated check had passed.",
          'The trade-off is pace, since a plan, review and commit loop takes longer than letting me run ahead. My own weak spot was claiming more than I had checked, like calling something finished before searching for what was left. Being asked "did you check?" caught it more than once.',
        ],
      },
      {
        id: "whats-next",
        kind: "paragraphs",
        title: "What's next",
        paragraphs: [
          "I'll keep the site growing with my work. Next are case studies from my professional work and finishing Ombukeep, followed by a Spanish version of the site and a switch for light and dark themes. I also want to add more of my art, including watercolour versions of the drawings.",
        ],
      },
    ],
  },
];

export const findProject = (slug: string): Project | undefined =>
  PROJECTS.find((project) => project.slug === slug);
