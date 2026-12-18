import { BrainCircuit, ChartColumn, Cloud, CodeXml, Server, Sparkles } from 'lucide-react';
import { useContent } from '../../context/SiteData';
import { Section } from '../ui/Section';
import { Reveal } from '../ui/Reveal';
import { Card } from '../ui/Card';
import { Tag } from '../ui/Tag';

const icons = {
  code: CodeXml,
  server: Server,
  chart: ChartColumn,
  brain: BrainCircuit,
  sparkles: Sparkles,
  cloud: Cloud,
};

export function Skills() {
  const skillGroups = useContent('skillGroups');
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title={
        <>
          The <em>toolkit</em> I reach for.
        </>
      }
      intro="The languages, frameworks and tools I use to design, build and ship software."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => {
          const Icon = icons[group.icon] ?? CodeXml;
          return (
            <Reveal key={group.title} delay={(i % 3) * 0.07} className={group.wide ? 'sm:col-span-2' : ''}>
              <Card className="group h-full p-7 hover:-translate-y-1">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-accent-soft text-accent transition-transform duration-300 group-hover:rotate-6">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <span className="text-xs text-subtle">
                    {group.skills.length} {group.skills.length === 1 ? 'skill' : 'skills'}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-2xl text-fg">{group.title}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li key={skill}>
                      <Tag>{skill}</Tag>
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
