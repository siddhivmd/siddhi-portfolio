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
      index="02"
      eyebrow="Skills"
      title="Technical toolkit."
      intro="The languages, frameworks and tools I use to design, build and ship software."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => {
          const Icon = icons[group.icon] ?? CodeXml;
          return (
            <Reveal key={group.title} delay={i * 0.05} className={group.wide ? 'sm:col-span-2' : ''}>
              <Card className="group h-full p-6">
                <div className="mb-5 flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-accent-soft text-accent">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <h3 className="font-medium text-fg">{group.title}</h3>
                </div>
                <ul className="flex flex-wrap gap-2">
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
