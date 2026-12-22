/** The words that belong to the interface rather than the content: link
 * and button text, headings and labels. Grouped by where they appear.
 * The other languages must have the same keys, because UiText is derived
 * from this object. Labels with a value inside are functions, so each
 * language can put the value where its grammar needs it */
export const UI_EN = {
  layout: {
    skipLink: "Skip to content",
    /** The labels Nav shows, plus the navigation's own name */
    nav: {
      name: "Main",
      about: "About",
      projects: "Projects",
      beyondCode: "Beyond code",
      resume: "Resume",
    },
    copyright: (year: number) => `© ${year} Felicitas`,
  },
  /** Each page's title and description for the browser tab, search results
   * and link previews. Home uses the site's own, and a project page uses
   * the project's title and summary */
  metadata: {
    about: {
      title: "About",
      description:
        "How I moved from business and marketing into frontend engineering, and how I work.",
    },
    beyondCode: {
      title: "Life beyond code",
      description:
        "The places I've lived, my cat, my art, and what else I enjoy.",
    },
    projects: {
      title: "Projects",
      description: "Things I've built, and the decisions behind them.",
    },
    resume: {
      title: "Resume",
      description:
        "Resume of Felicitas Viarenghi: experience, education, and skills.",
    },
  },
  /** Headings and link text on each page */
  pages: {
    home: {
      greeting: "Hi, I'm Felicitas.",
      aboutLink: "About me",
      resumeLink: "View resume",
    },
    about: {
      title: "About me",
      careerStory: "How I got here",
      workPrinciples: "How I work",
      lookingFor: "What I'm looking for",
      skills: "What I work with",
      beyondCode: "Beyond code",
      moreOnResume: "More on my resume",
      moreOnBeyondCode: "More on my Beyond code page",
    },
    beyondCode: {
      title: "Life beyond code",
      places: "Places I've lived",
      cat: "Meet Fluffy",
      /** The cat carousel's accessible name */
      catCarousel: "Fluffy",
      art: "Drawings and paintings",
      interests: "Other interests",
    },
    projects: {
      title: "Projects",
      allProjects: "All projects",
      techStack: "Tech stack",
    },
    resume: {
      download: "Download resume (PDF)",
      summary: "Summary",
      lookingFor: "Looking for",
      experience: "Experience",
      /** Where experience carries on, on the printed resume's second page */
      experienceContinued: "Experience, continued",
      earlierExperience: "Earlier experience",
      education: "Education",
      skills: "Skills",
      languages: "Languages",
      projects: "Projects",
      /** This website's name on the printed resume, where "this website"
       * would point at nothing */
      ownWebsite: "My website",
    },
  },
  /** Words inside components that appear on more than one page, or that
   * stand for a fixed set of values in the content */
  components: {
    projectStatus: { "in-development": "In development" },
    /** The "named" ones are what screen readers announce. They start with
     * the visible text, so voice control users can say what they see */
    projectLinks: {
      live: "Live site",
      liveNamed: (project: string) => `Live site: ${project}`,
      repo: "Source code",
      repoNamed: (project: string) => `Source code: ${project}`,
    },
    /** Only the levels that are words; B2 is B2 in any language */
    languageLevels: { native: "native", bilingual: "bilingual" },
    /** Stands in for the end date of a current role */
    present: "Present",
    dialog: { close: "Close" },
    /** "Named" starts with the visible text, as in projectLinks */
    interestCard: {
      readMore: "Read more",
      readMoreNamed: (interest: string) => `Read more about ${interest}`,
    },
    carousel: {
      /** What screen readers call the carousel and each of its slides,
       * in place of "region" and "group" */
      role: "carousel",
      slideRole: "slide",
      slide: (position: number, total: number) => `${position} of ${total}`,
      previous: "Previous image",
      next: "Next image",
      /** The dot that goes to an image */
      goTo: (position: number, total: number) =>
        `Image ${position} of ${total}`,
    },
  },
};
