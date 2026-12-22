import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/ui/PageHeader/PageHeader";
import { PointList } from "@/components/ui/PointList/PointList";
import { Section } from "@/components/ui/Section/Section";
import { InlineList } from "@/components/ui/InlineList/InlineList";
import { BulletList } from "@/components/ui/BulletList/BulletList";
import { StatusBadge } from "@/components/ui/StatusBadge/StatusBadge";
import { ProjectLinks } from "@/components/projects/ProjectLinks/ProjectLinks";
import { localePath } from "@/content/locale-path";
import {
  type CaseStudySection,
  findProject,
  PROJECT_SLUGS,
} from "@/content/projects";
import { getUi } from "@/content/ui";
import { readLocale } from "../../../read-locale";
import { Icon } from "@/components/ui/Icon/Icon";
import styles from "./page.module.css";

type ProjectPageProps = PageProps<"/[lang]/projects/[slug]">;

const SectionContent = ({ section }: { section: CaseStudySection }) => {
  switch (section.kind) {
    case "paragraphs":
      return section.paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ));
    case "points":
      return <PointList points={section.points} />;
    case "list":
      return (
        <>
          {section.intro && <p>{section.intro}</p>}
          <BulletList items={section.items} />
          {section.outro && <p>{section.outro}</p>}
        </>
      );
  }
};

// Only slugs from PROJECT_SLUGS exist; anything else is a 404
export const dynamicParams = false;

export const generateStaticParams = () =>
  PROJECT_SLUGS.map((slug) => ({ slug }));

export const generateMetadata = async ({
  params,
}: ProjectPageProps): Promise<Metadata> => {
  const { slug } = await params;
  const project = findProject(await readLocale(params), slug);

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
  const lang = await readLocale(params);
  const project = findProject(lang, slug);
  const ui = getUi(lang).pages.projects;

  if (!project) {
    notFound();
  }

  return (
    <article className={styles.project}>
      <div className={styles.intro}>
        <Link href={localePath(lang, "/projects")} className={styles.back}>
          <Icon name="arrow-left" /> {ui.allProjects}
        </Link>
        <PageHeader
          title={project.title}
          lead={project.summary}
          badge={
            project.status && (
              <StatusBadge status={project.status} lang={lang} />
            )
          }
        />
        <ProjectLinks title={project.title} links={project.links} lang={lang} />
      </div>

      <Section id="tech" title={ui.techStack}>
        <InlineList items={project.tech} />
      </Section>

      {project.caseStudy.map((section) => (
        <Section key={section.id} id={section.id} title={section.title}>
          <SectionContent section={section} />
        </Section>
      ))}
    </article>
  );
};

export default ProjectPage;
