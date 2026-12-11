import type { ProjectStatus } from "@/content/projects";
import styles from "./StatusBadge.module.css";

type StatusBadgeProps = {
  status: ProjectStatus;
};

const LABELS: Record<ProjectStatus, string> = {
  "in-development": "In development",
};

// Plain text in a pill, so screen readers read it as part of the content
// around it, with no role to announce
export const StatusBadge = ({ status }: StatusBadgeProps) => (
  <p className={styles.badge}>{LABELS[status]}</p>
);
