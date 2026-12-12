import { Briefcase } from 'lucide-react';
import { useContent } from '../../context/SiteData';
import { Section } from '../ui/Section';
import { Reveal } from '../ui/Reveal';
import { Card } from '../ui/Card';
import { TagList } from '../ui/Tag';

export function Experience() {
  const experience = useContent('experience');
  return (
    <Section id="experience" index="03" eyebrow="Experience" title="Where I'm building.">
      <ol className="relative space-y-8 border-l border-line pl-6 sm:pl-10">
        {experience.map((job) => (
          <Reveal as="li" key={`${job.company}-${job.role}`} className="relative">
            <span
              className="absolute top-6 -left-[calc(1.5rem+5px)] flex h-2.5 w-2.5 sm:-left-[calc(2.5rem+5px)]"
              aria-hidden="true"
            >
              {job.current && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-50 motion-reduce:hidden" />
              )}
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent ring-4 ring-bg" />
            </span>

            <Card className="p-6 sm:p-8">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 hidden h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-line bg-surface-2 text-muted sm:inline-flex">
                    <Briefcase size={18} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-fg">{job.role}</h3>
                    <p className="text-sm text-muted">{job.company}</p>
                  </div>
                </div>
                <p className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-line bg-surface-2 px-3 py-1 font-mono text-xs text-muted">
                  {job.current && <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />}
                  {job.period}
                </p>
              </div>

              <ul className="mt-6 space-y-3">
                {job.points.map((point) => (
                  <li key={point} className="flex gap-3 text-sm leading-relaxed text-muted sm:text-base">
                    <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>

              {job.tech?.length > 0 && <TagList items={job.tech} className="mt-6" />}
            </Card>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
