import { SiteFrame } from "@/components/layout/SiteFrame/SiteFrame";
import { readLocale } from "../read-locale";

// Every page a visitor browses gets the header and footer. A route group,
// so the folder doesn't show in the address, and the printable resume
// can sit outside it
const SiteLayout = async ({ children, params }: LayoutProps<"/[lang]">) => {
  const lang = await readLocale(params);

  return <SiteFrame lang={lang}>{children}</SiteFrame>;
};

export default SiteLayout;
