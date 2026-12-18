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

// Groups cycle through the three washes so the grid isn't a wall of identical boxes.
const tints = [
  { wash: 'from-wash-clay', tile: 'bg-wash-clay text-accent' },
  { wash: 'from-wash-sage', tile: 'bg-wash-sage text-sage' },
  { wash: 'from-wash-mist', tile: 'bg-wash-mist text-mist' },
];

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
          const tint = tints[i % tints.length];
          return (
            <Reveal key={group.title} delay={(i % 3) * 0.07} className={group.wide ? 'sm:col-span-2' : ''}>
              <Card className="group relative h-full overflow-hidden p-7 hover:-translate-y-1">
                <div className={`pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b ${tint.wash} to-transparent`} aria-hidden="true" />
                <div className="relative flex items-center justify-between">
                  <span className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-line ${tint.tile} transition-transform duration-300 group-hover:rotate-6`}>
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <span className="text-xs text-subtle">
                    {group.skills.length} {group.skills.length === 1 ? 'skill' : 'skills'}
                  </span>
                </div>
                <h3 className="relative mt-6 font-display text-2xl text-fg">{group.title}</h3>
                <ul className="relative mt-4 flex flex-wrap gap-2">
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
