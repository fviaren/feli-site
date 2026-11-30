// "page" for the exact page; "true" for a parent section, e.g. Projects on a
// case study page. "/" is excluded, since every path starts with it.
export const getAriaCurrent = (
  pathname: string,
  href: string,
): "page" | "true" | undefined => {
  if (pathname === href) {
    return "page";
  }
  if (href !== "/" && pathname.startsWith(`${href}/`)) {
    return "true";
  }
  return undefined;
};
