import { GraduationCap } from 'lucide-react';
import { useContent } from '../../context/SiteData';
import { Section } from '../ui/Section';
import { Reveal } from '../ui/Reveal';
import { Card } from '../ui/Card';

function Leadership() {
  const leadership = useContent('leadership');
  return (
    <Reveal className="mt-20" delay={0.05}>
      <h3 id="leadership-heading" className="mb-2 inline-flex items-center gap-3 text-sm font-medium text-accent">
        <span className="h-px w-8 bg-accent" aria-hidden="true" />
        Leadership &amp; activities
      </h3>
      <ul aria-labelledby="leadership-heading" className="divide-y divide-line border-b border-line">
        {leadership.map((item) => (
          <li key={item.role} className="grid gap-3 py-8 md:grid-cols-[1fr_1.2fr] md:gap-12">
            <div>
              <p className="font-display text-2xl leading-snug text-fg">{item.role}</p>
              <p className="mt-1 text-sm text-subtle">{item.org}</p>
            </div>
            <ul className="space-y-2">
              {item.points.map((point) => (
                <li key={point} className="text-base leading-relaxed text-muted">
                  {point}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}

export function Education() {
  const education = useContent('education');
  return (
    <Section
      id="education"
      eyebrow="Education"
      title={
        <>
          Where I <em>learned</em> the craft.
        </>
      }
    >
      <div className="grid gap-5 md:grid-cols-2">
        {education.map((item, i) => (
          <Reveal key={item.degree} delay={i * 0.08} className="h-full">
            <Card className="flex h-full flex-col p-8 hover:-translate-y-1">
              <div className="flex items-start justify-between gap-4">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-accent-soft text-accent">
                  <GraduationCap size={20} aria-hidden="true" />
                </span>
                <span className="rounded-full bg-surface-2 px-3 py-1 text-xs font-medium text-muted">{item.period}</span>
              </div>
              <h3 className="mt-7 font-display text-3xl leading-tight text-fg">{item.degree}</h3>
              <p className="mt-3 text-base leading-relaxed text-muted">
                {item.institution}, {item.place}
              </p>
              <p className="mt-auto pt-7 text-sm font-medium text-accent">{item.score}</p>
            </Card>
          </Reveal>
        ))}
      </div>

      <Leadership />
    </Section>
  );
}
