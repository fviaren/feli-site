import type { Metadata } from "next";
import { PrintEntry } from "@/components/print/PrintEntry/PrintEntry";
import { PrintHeader } from "@/components/print/PrintHeader/PrintHeader";
import { PrintSection } from "@/components/print/PrintSection/PrintSection";
import { PrintSideEntry } from "@/components/print/PrintSideEntry/PrintSideEntry";
import { PrintSkills } from "@/components/print/PrintSkills/PrintSkills";
import { DateRange } from "@/components/resume/DateRange/DateRange";
import type { Locale } from "@/content/locale";
import {
  CONTACT_LINKS,
  FULL_NAME,
  getProfile,
  type ResumeItem,
} from "@/content/profile";
import { getProjects, type Project } from "@/content/projects";
import { getUi } from "@/content/ui";
import { languageLabel } from "@/lib/languageLabel";
import { readLocale } from "../../../read-locale";
import { linkLabel, siteHome } from "./links";
import styles from "./page.module.css";

// The resume laid out as two A4 pages, to be saved as the PDF. Not part of
// the browsable site: no header or footer, no link to it, not in the
// sitemap, and search engines are asked to leave it out
export const generateMetadata = async ({
  params,
}: PageProps<"/[lang]/resume/print">): Promise<Metadata> => ({
  // Also the PDF's title, which shows in a PDF reader's title bar
  title: {
    absolute: `${FULL_NAME} – ${getUi(await readLocale(params)).metadata.resume.title}`,
  },
  robots: { index: false, follow: false },
});

type RoleProps = {
  item: ResumeItem;
  lang: Locale;
};

const Role = ({ item, lang }: RoleProps) => (
  <PrintEntry
    title={item.title}
    detail={[item.organization, item.location].filter(Boolean).join(" · ")}
    aside={
      <DateRange
        start={item.start}
        end={item.end}
        lang={lang}
        className={styles.dates}
      />
    }
    note={item.note}
  >
    <ul>
      {item.highlights.map((highlight) => (
        <li key={highlight}>{highlight}</li>
      ))}
    </ul>
  </PrintEntry>
);

type SideItemProps = RoleProps & {
  highlightsAs: "list" | "lines";
};

const SideItem = ({ item, lang, highlightsAs }: SideItemProps) => (
  <PrintSideEntry
    title={item.title}
    place={[item.organization, item.location].filter(Boolean).join(", ")}
    dates={
      <DateRange
        start={item.start}
        end={item.end}
        lang={lang}
        className={styles.dates}
      />
    }
    highlights={item.highlights}
    highlightsAs={highlightsAs}
  />
);

type ProjectItemProps = {
  project: Project;
  lang: Locale;
};

const ProjectItem = ({ project, lang }: ProjectItemProps) => {
  const ui = getUi(lang);
  // On the site, this website is "This website", with no live link, since
  // it would point at the page it's on. On paper neither means anything,
  // so it gets its own name and its address
  const isOwnWebsite = project.slug === "this-website";
  const href = isOwnWebsite ? siteHome(lang) : project.links.live;
  const { projectStatus } = ui.components;

  return (
    <PrintEntry
      title={isOwnWebsite ? ui.pages.resume.ownWebsite : project.title}
      detail={project.status && projectStatus[project.status]}
      aside={
        href && (
          <a className={styles.projectLink} href={href}>
            {linkLabel(href)}
          </a>
        )
      }
    >
      <p>{project.overview}</p>
    </PrintEntry>
  );
};

const ResumePrintPage = async ({
  params,
}: PageProps<"/[lang]/resume/print">) => {
  const lang = await readLocale(params);
  const {
    role,
    location,
    summary,
    lookingForRole,
    skillGroups,
    languages,
    experience,
    earlierExperience,
    education,
  } = getProfile(lang);
  const { projects } = getProjects(lang);
  const { resume } = getUi(lang).pages;
  const home = siteHome(lang);
  // The latest role fills the rest of the first page, after the summary.
  // The export checks that nothing runs past the bottom of either page
  const [latestRole, ...earlierRoles] = experience;

  return (
    <main className={styles.paper}>
      <div className={styles.sheet}>
        <PrintHeader
          name={FULL_NAME}
          role={role}
          location={location}
          links={[{ label: linkLabel(home), href: home }, ...CONTACT_LINKS]}
        />
        <div className={styles.columns}>
          <div className={styles.side}>
            <PrintSection title={resume.lookingFor}>
              <p>{lookingForRole}</p>
            </PrintSection>
            <PrintSection title={resume.skills}>
              <PrintSkills groups={skillGroups} />
            </PrintSection>
            <PrintSection title={resume.languages}>
              <ul role="list" className={styles.plainList}>
                {languages.map((language) => (
                  <li key={language.id}>{languageLabel(language, lang)}</li>
                ))}
              </ul>
            </PrintSection>
          </div>
          <div className={styles.main}>
            <PrintSection title={resume.summary}>
              <p>{summary}</p>
            </PrintSection>
            <PrintSection title={resume.experience}>
              <Role item={latestRole} lang={lang} />
            </PrintSection>
          </div>
        </div>
      </div>

      <div className={`${styles.sheet} ${styles.continued}`}>
        <div className={styles.columns}>
          <div className={styles.side}>
            <PrintSection title={resume.education}>
              {education.map((item) => (
                <SideItem
                  key={item.id}
                  item={item}
                  lang={lang}
                  highlightsAs="lines"
                />
              ))}
            </PrintSection>
            <PrintSection title={resume.earlierExperience}>
              {earlierExperience.map((item) => (
                <SideItem
                  key={item.id}
                  item={item}
                  lang={lang}
                  highlightsAs="list"
                />
              ))}
            </PrintSection>
          </div>
          <div className={styles.main}>
            <PrintSection title={resume.experienceContinued}>
              {earlierRoles.map((item) => (
                <Role key={item.id} item={item} lang={lang} />
              ))}
            </PrintSection>
            <PrintSection title={resume.projects}>
              {projects.map((project) => (
                <ProjectItem key={project.slug} project={project} lang={lang} />
              ))}
            </PrintSection>
          </div>
        </div>
      </div>
    </main>
  );
};

export default ResumePrintPage;
