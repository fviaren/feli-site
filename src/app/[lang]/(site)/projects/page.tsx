import type { Metadata } from "next";
import { ProjectCard } from "@/components/projects/ProjectCard/ProjectCard";
import { PageHeader } from "@/components/ui/PageHeader/PageHeader";
import { getProjects } from "@/content/projects";
import { getUi } from "@/content/ui";
import { readLocale } from "../../read-locale";
import styles from "./page.module.css";

export const generateMetadata = async ({
  params,
}: PageProps<"/[lang]/projects">): Promise<Metadata> => ({
  ...getUi(await readLocale(params)).metadata.projects,
  alternates: { canonical: "/projects" },
});

const ProjectsPage = async ({ params }: PageProps<"/[lang]/projects">) => {
  const lang = await readLocale(params);
  const { intro, projects } = getProjects(lang);
  const ui = getUi(lang).pages.projects;

  return (
    <div className={styles.projects}>
      <PageHeader title={ui.title} lead={intro} />
      {/* role="list": Safari stops announcing a list once its bullets are
        hidden. VoiceOver read these items one by one, without the list */}
      <ul role="list" className={styles.list}>
        {projects.map((project) => (
          <li key={project.slug}>
            <ProjectCard project={project} lang={lang} />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProjectsPage;
