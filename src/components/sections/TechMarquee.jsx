import { useContent } from '../../context/SiteData';

/** Slow, endless ticker of every skill: a calm visual break between hero and About. */
export function TechMarquee() {
  const skillGroups = useContent('skillGroups');
  const skills = [...new Set(skillGroups.flatMap((g) => g.skills))];
  if (skills.length === 0) return null;

  const row = (hidden) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {skills.map((skill) => (
        <li key={skill} className="flex items-center">
          <span className="px-6 font-display text-3xl whitespace-nowrap text-muted italic sm:text-4xl">{skill}</span>
          <span className="text-accent" aria-hidden="true">✦</span>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="marquee mask-fade-x overflow-hidden border-y border-line bg-surface/50 py-6" aria-label="Technologies I work with">
      <div className="marquee-track flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
