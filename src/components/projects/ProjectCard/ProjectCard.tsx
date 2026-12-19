import Link from "next/link";
import { InlineList } from "@/components/ui/InlineList/InlineList";
import { StatusBadge } from "@/components/ui/StatusBadge/StatusBadge";
import { ProjectLinks } from "@/components/projects/ProjectLinks/ProjectLinks";
import type { Locale } from "@/content/locale";
import { localePath } from "@/content/locale-path";
import type { Project } from "@/content/projects";
import styles from "./ProjectCard.module.css";

type ProjectCardProps = {
  project: Project;
  lang: Locale;
};

export const ProjectCard = ({ project, lang }: ProjectCardProps) => {
  const { slug, title, status, summary, tech, links } = project;

  return (
    <article className={styles.card}>
      {/* The badge sits beside the title, outside the heading, so the
          heading and the link stay just the project's name */}
      <div className={styles.titleRow}>
        <h2 className={styles.title}>
          <Link
            href={localePath(lang, `/projects/${slug}`)}
            className={styles.titleLink}
          >
            {title}
          </Link>
        </h2>
        {status && <StatusBadge status={status} lang={lang} />}
      </div>
      <p>{summary}</p>
      <InlineList items={tech} />
      <ProjectLinks
        title={title}
        links={links}
        lang={lang}
        className={styles.links}
      />
    </article>
  );
};
