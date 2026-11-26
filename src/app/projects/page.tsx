import type { Metadata } from "next";
import { ProjectCard } from "@/components/projects/ProjectCard/ProjectCard";
import { PageHeader } from "@/components/ui/PageHeader/PageHeader";
import { PROJECTS } from "@/content/projects";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Projects",
  description: "Things I've built, and the decisions behind them.",
};

const ProjectsPage = () => (
  <div className={styles.projects}>
    <PageHeader
      title="Projects"
      lead="Ahoy, a chest of treasures hauled up from the deep, each one polished till it shines."
    />
    <ul className={styles.grid}>
      {PROJECTS.map((project) => (
        <li key={project.slug}>
          <ProjectCard project={project} />
        </li>
      ))}
    </ul>
  </div>
);

export default ProjectsPage;
