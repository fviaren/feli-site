import { Fragment } from "react";
import type { SkillGroup } from "@/content/profile";
import styles from "./PrintSkills.module.css";

type PrintSkillsProps = {
  groups: readonly SkillGroup[];
};

// Each group's name over its skills, separated by gold dots. The dots are
// characters rather than a list's generated content, so they also come
// through when the PDF's text is copied
export const PrintSkills = ({ groups }: PrintSkillsProps) => (
  <dl>
    {groups.map(({ name, skills }) => (
      <div key={name} className={styles.group}>
        <dt className={styles.name}>{name}</dt>
        <dd>
          {skills.map((skill, index) => (
            <Fragment key={skill}>
              {/* The spaces stay outside the hidden dot, so screen
                  readers still hear the skills as separate words */}
              {index > 0 && (
                <>
                  {" "}
                  <span className={styles.dot} aria-hidden="true">
                    ·
                  </span>{" "}
                </>
              )}
              {skill}
            </Fragment>
          ))}
        </dd>
      </div>
    ))}
  </dl>
);
