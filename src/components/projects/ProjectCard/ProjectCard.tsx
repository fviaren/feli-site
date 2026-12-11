import Link from "next/link";
import { InlineList } from "@/components/ui/InlineList/InlineList";
import { StatusBadge } from "@/components/ui/StatusBadge/StatusBadge";
import { ProjectLinks } from "@/components/projects/ProjectLinks/ProjectLinks";
import type { Project } from "@/content/projects";
import styles from "./ProjectCard.module.css";

type ProjectCardProps = {
  project: Project;
};

export const ProjectCard = ({ project }: ProjectCardProps) => {
  const { slug, title, status, summary, tech, links } = project;

  return (
    <article className={styles.card}>
      {/* The badge sits beside the title, outside the heading, so the
          heading and the link stay just the project's name */}
      <div className={styles.titleRow}>
        <h2 className={styles.title}>
          <Link href={`/projects/${slug}`} className={styles.titleLink}>
            {title}
          </Link>
        </h2>
        {status && <StatusBadge status={status} />}
      </div>
      <p>{summary}</p>
      <InlineList items={tech} />
      <ProjectLinks title={title} links={links} className={styles.links} />
    </article>
  );
};
