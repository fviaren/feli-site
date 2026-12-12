/** Every page of the site, one per route, for checks that run on each */
export const PAGES = [
  "/",
  "/about",
  "/projects",
  "/projects/ombukeep",
  "/projects/this-website",
  "/beyond-code",
  "/resume",
] as const;

/** Any unknown URL, which shows the not found page */
export const NOT_FOUND_PAGE = "/not-a-page";
