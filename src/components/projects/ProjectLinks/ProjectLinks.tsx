import { Icon } from "@/components/ui/Icon/Icon";
import type { Project } from "@/content/projects";
import styles from "./ProjectLinks.module.css";

type ProjectLinksProps = {
  title: string;
  links: Project["links"];
  /** Layout from the parent, like its spacing */
  className?: string;
};

// Nothing at all when a project has no links yet, rather than an empty list
export const ProjectLinks = ({ title, links, className }: ProjectLinksProps) =>
  links.live || links.repo ? (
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
          <a href={links.live} aria-label={`Live site: ${title}`}>
            Live site <Icon name="arrow-up-right" />
          </a>
        </li>
      )}
      {links.repo && (
        <li>
          <a href={links.repo} aria-label={`Source code: ${title}`}>
            Source code <Icon name="arrow-up-right" />
          </a>
        </li>
      )}
    </ul>
  ) : null;
