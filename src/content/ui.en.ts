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
};
