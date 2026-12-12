import { GraduationCap, Users } from 'lucide-react';
import { useContent } from '../../context/SiteData';
import { Section } from '../ui/Section';
import { Reveal } from '../ui/Reveal';
import { Card } from '../ui/Card';

function Leadership() {
  const leadership = useContent('leadership');
  return (
    <Reveal className="mt-16" delay={0.05}>
      <div className="mb-6 flex items-center gap-3">
        <Users size={16} className="text-subtle" aria-hidden="true" />
        <h3 id="leadership-heading" className="font-mono text-xs tracking-wider text-subtle uppercase">
          Leadership &amp; Activities
        </h3>
      </div>
      <ul aria-labelledby="leadership-heading" className="grid gap-x-10 gap-y-6 border-t border-line pt-6 md:grid-cols-2">
        {leadership.map((item) => (
          <li key={item.role}>
            <p className="text-sm font-medium text-fg">
              {item.role} <span className="font-normal text-subtle">· {item.org}</span>
            </p>
            <ul className="mt-2 space-y-1">
              {item.points.map((point) => (
                <li key={point} className="text-sm leading-relaxed text-muted">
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
    <Section id="education" index="05" eyebrow="Education" title="Academic foundation.">
      <div className="grid gap-5 md:grid-cols-2">
        {education.map((item, i) => (
          <Reveal key={item.degree} delay={i * 0.08} className="h-full">
            <Card className="flex h-full flex-col p-6 sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-surface-2 text-muted">
                  <GraduationCap size={18} aria-hidden="true" />
                </span>
                <span className="font-mono text-xs text-subtle">{item.period}</span>
              </div>
              <h3 className="mt-5 text-lg font-semibold text-fg">{item.degree}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted">
                {item.institution}, {item.place}
              </p>
              <p className="mt-auto pt-5">
                <span className="inline-flex rounded-md border border-line bg-accent-soft px-2.5 py-1 font-mono text-xs text-accent">
                  {item.score}
                </span>
              </p>
            </Card>
          </Reveal>
        ))}
      </div>

      <Leadership />
    </Section>
  );
}
