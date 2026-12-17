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
      experience: "Experience",
      earlierExperience: "Earlier experience",
      education: "Education",
      skills: "Skills",
      languages: "Languages",
    },
  },
};
