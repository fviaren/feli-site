import type { Metadata } from "next";
import { ProjectCard } from "@/components/projects/ProjectCard/ProjectCard";
import { PageHeader } from "@/components/ui/PageHeader/PageHeader";
import { PROJECTS, PROJECTS_INTRO } from "@/content/projects";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Projects",
  description: "Things I've built, and the decisions behind them.",
  alternates: { canonical: "/projects" },
};

const ProjectsPage = () => (
  <div className={styles.projects}>
    <PageHeader title="Projects" lead={PROJECTS_INTRO} />
    {/* role="list": Safari stops announcing a list once its bullets are
        hidden. VoiceOver read these items one by one, without the list */}
    <ul role="list" className={styles.list}>
      {PROJECTS.map((project) => (
        <li key={project.slug}>
          <ProjectCard project={project} />
        </li>
      ))}
    </ul>
  </div>
);

export default ProjectsPage;
