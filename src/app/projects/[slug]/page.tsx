import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/ui/PageHeader/PageHeader";
import { PointList } from "@/components/ui/PointList/PointList";
import { Section } from "@/components/ui/Section/Section";
import { InlineList } from "@/components/ui/InlineList/InlineList";
import { findProject, PROJECTS } from "@/content/projects";
import { Icon } from "@/components/ui/Icon/Icon";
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

  return project
    ? {
        title: project.title,
        description: project.summary,
        alternates: { canonical: `/projects/${project.slug}` },
      }
    : {};
};

const ProjectPage = async ({ params }: ProjectPageProps) => {
  const { slug } = await params;
  const project = findProject(slug);

  if (!project) {
    notFound();
  }

  return (
    <article className={styles.project}>
      <div className={styles.intro}>
        <Link href="/projects" className={styles.back}>
          <Icon name="arrow-left" /> All projects
        </Link>
        <PageHeader title={project.title} lead={project.summary} />
      </div>

      <Section id="tech" title="Tech stack">
        <InlineList items={project.tech} />
      </Section>

      {project.caseStudy.map((section) => (
        <Section key={section.id} id={section.id} title={section.title}>
          {section.kind === "points" ? (
            <PointList points={section.points} />
          ) : (
            section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))
          )}
        </Section>
      ))}
    </article>
  );
};

export default ProjectPage;
