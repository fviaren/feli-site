import type { Point } from "@/content/point";

/** Either paragraphs or points, never both or neither. Both are non-empty,
 * so a section can't render as a heading with nothing under it */
type CaseStudyContent =
  | { kind: "paragraphs"; paragraphs: readonly [string, ...string[]] }
  | { kind: "points"; points: readonly [Point, ...Point[]] };

export type CaseStudySection = CaseStudyContent & {
  /** Unique within the case study; used for the section's heading id */
  id: string;
  title: string;
};

export type Project = {
  /** URL-safe id, used in /projects/[slug] */
  slug: string;
  title: string;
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
    slug: "this-website",
    title: "This website",
    summary:
      "The site you're reading. I built it with Next.js and TypeScript, with accessibility, typed content and small, reviewed commits from the start.",
    tech: ["Next.js", "React", "TypeScript", "CSS Modules", "Vercel"],
    links: {},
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
          "I'll keep the site growing with my work. Next are case studies from my professional work and a new project I'm building now, followed by a Spanish version of the site and a switch for light and dark themes. I also want to add more of my art, including watercolour versions of the drawings.",
        ],
      },
    ],
  },
];

export const findProject = (slug: string): Project | undefined =>
  PROJECTS.find((project) => project.slug === slug);
