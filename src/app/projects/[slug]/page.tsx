import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/ui/PageHeader/PageHeader";
import { Section } from "@/components/ui/Section/Section";
import { TagList } from "@/components/ui/TagList/TagList";
import { findProject, PROJECTS } from "@/content/projects";
import styles from "./page.module.css";

type ProjectPageProps = PageProps<"/projects/[slug]">;

// Only slugs from PROJECTS exist; anything else is a 404
export const dynamicParams = false;

export const generateStaticParams = () =>
  PROJECTS.map(({ slug }) => ({ slug }));

export const generateMetadata = async ({
  params,
}: ProjectPageProps): Promise<Metadata> => {
  const { slug } = await params;
  const project = findProject(slug);

  return project ? { title: project.title, description: project.summary } : {};
};

const ProjectPage = async ({ params }: ProjectPageProps) => {
  const { slug } = await params;
  const project = findProject(slug);

  if (!project) {
    notFound();
  }

  return (
    <article className={styles.project}>
      <PageHeader title={project.title} lead={project.summary} />

      <Section id="tech" title="Tech stack">
        <TagList items={project.tech} />
      </Section>
    </article>
  );
};

export default ProjectPage;
