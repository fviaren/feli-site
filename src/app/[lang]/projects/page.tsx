import type { Metadata } from "next";
import { ProjectCard } from "@/components/projects/ProjectCard/ProjectCard";
import { PageHeader } from "@/components/ui/PageHeader/PageHeader";
import { getProjects } from "@/content/projects";
import { readLocale } from "../read-locale";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Projects",
  description: "Things I've built, and the decisions behind them.",
  alternates: { canonical: "/projects" },
};

const ProjectsPage = async ({ params }: PageProps<"/[lang]/projects">) => {
  const { intro, projects } = getProjects(await readLocale(params));

  return (
    <div className={styles.projects}>
      <PageHeader title="Projects" lead={intro} />
      {/* role="list": Safari stops announcing a list once its bullets are
        hidden. VoiceOver read these items one by one, without the list */}
      <ul role="list" className={styles.list}>
        {projects.map((project) => (
          <li key={project.slug}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProjectsPage;
