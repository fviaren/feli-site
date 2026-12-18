import type { Locale } from "@/content/locale";
import type { ProjectStatus } from "@/content/projects";
import { getUi } from "@/content/ui";
import styles from "./StatusBadge.module.css";

type StatusBadgeProps = {
  status: ProjectStatus;
  lang: Locale;
};

// Plain text in a pill, so screen readers read it as part of the content
// around it, with no role to announce
export const StatusBadge = ({ status, lang }: StatusBadgeProps) => (
  <p className={styles.badge}>{getUi(lang).components.projectStatus[status]}</p>
);
