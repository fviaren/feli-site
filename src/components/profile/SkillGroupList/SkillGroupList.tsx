import { TagList } from "@/components/ui/TagList/TagList";
import type { SkillGroup } from "@/content/profile";
import styles from "./SkillGroupList.module.css";

type SkillGroupListProps = {
  groups: readonly SkillGroup[];
};

// A description list: each group name is a term, its skills describe it
export const SkillGroupList = ({ groups }: SkillGroupListProps) => (
  <dl className={styles.list}>
    {groups.map(({ name, skills }) => (
      <div key={name} className={styles.group}>
        <dt className={styles.name}>{name}</dt>
        <dd>
          <TagList items={skills} />
        </dd>
      </div>
    ))}
  </dl>
);
