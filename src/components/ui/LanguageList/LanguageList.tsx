import type { Language } from "@/content/profile";

type LanguageListProps = {
  languages: readonly Language[];
};

export const LanguageList = ({ languages }: LanguageListProps) => (
  <ul>
    {languages.map(({ name, level }) => (
      <li key={name}>
        {name} ({level})
      </li>
    ))}
  </ul>
);
