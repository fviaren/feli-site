import Link from "next/link";
import { InlineList } from "@/components/ui/InlineList/InlineList";
import type { Project } from "@/content/projects";
import styles from "./ProjectCard.module.css";

type ProjectCardProps = {
  project: Project;
};

export const ProjectCard = ({ project }: ProjectCardProps) => {
  const { slug, title, summary, tech, links } = project;
  const hasLinks = Boolean(links.live || links.repo);

  return (
    <article className={styles.card}>
      <h2 className={styles.title}>
        <Link href={`/projects/${slug}`} className={styles.titleLink}>
          {title}
        </Link>
      </h2>
      <p>{summary}</p>
      <InlineList items={tech} />
      {hasLinks && (
        // role="list": Safari stops announcing a list once its bullets are
        // hidden. VoiceOver read these items one by one, without the list
        <ul role="list" className={styles.links}>
          {/* aria-label keeps the visible text but adds the project name,
              so screen readers can tell repeated "Live site" links apart */}
          {links.live && (
            <li>
              <a href={links.live} aria-label={`Live site: ${title}`}>
                Live site
              </a>
            </li>
          )}
          {links.repo && (
            <li>
              <a href={links.repo} aria-label={`Source code: ${title}`}>
                Source code
              </a>
            </li>
          )}
        </ul>
      )}
    </article>
  );
};
