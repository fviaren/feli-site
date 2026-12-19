// "/en/about" → "/about" and "/en" → "/". Anything else stays as it is
export const toPagePath = (pathname: string): string =>
  pathname.replace(/^\/en(?=\/|$)/, "") || "/";
