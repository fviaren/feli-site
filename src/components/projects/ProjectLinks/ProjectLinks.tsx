import { Icon } from "@/components/ui/Icon/Icon";
import type { Locale } from "@/content/locale";
import type { Project } from "@/content/projects";
import { getUi } from "@/content/ui";
import styles from "./ProjectLinks.module.css";

type ProjectLinksProps = {
  title: string;
  links: Project["links"];
  lang: Locale;
  /** Layout from the parent, like its spacing */
  className?: string;
};

// Nothing at all when a project has no links yet, rather than an empty list
export const ProjectLinks = ({
  title,
  links,
  lang,
  className,
}: ProjectLinksProps) => {
  const labels = getUi(lang).components.projectLinks;

  return links.live || links.repo ? (
    // role="list": Safari stops announcing a list once its bullets are
    // hidden. VoiceOver read these items one by one, without the list
    <ul
      role="list"
      className={[styles.links, className].filter(Boolean).join(" ")}
    >
      {/* aria-label keeps the visible text but adds the project name, so
          screen readers can tell repeated "Live site" links apart */}
      {links.live && (
        <li>
          <a href={links.live} aria-label={labels.liveNamed(title)}>
            {labels.live} <Icon name="arrow-up-right" />
          </a>
        </li>
      )}
      {links.repo && (
        <li>
          <a href={links.repo} aria-label={labels.repoNamed(title)}>
            {labels.repo} <Icon name="arrow-up-right" />
          </a>
        </li>
      )}
    </ul>
  ) : null;
};
