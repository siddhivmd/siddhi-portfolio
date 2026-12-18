import { useContent } from '../../context/SiteData';
import { Section } from '../ui/Section';
import { Reveal } from '../ui/Reveal';
import { TagList } from '../ui/Tag';

export function Experience() {
  const experience = useContent('experience');
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title={
        <>
          Where I&apos;m <em>building</em> right now.
        </>
      }
    >
      <ol className="border-t border-line">
        {experience.map((job) => (
          <Reveal
            as="li"
            key={`${job.company}-${job.role}`}
            className="grid gap-6 border-b border-line py-10 md:grid-cols-[14rem_1fr] md:gap-12 lg:py-12"
          >
            <div>
              <p className="inline-flex items-center gap-2 text-sm font-medium text-muted">
                {job.current && (
                  <span className="relative flex h-2 w-2" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sage opacity-60 motion-reduce:hidden" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-sage" />
                  </span>
                )}
                {job.period}
              </p>
              <p className="mt-2 text-sm text-subtle">{job.company}</p>
            </div>

            <div className="min-w-0">
              <h3 className="font-display text-3xl leading-tight text-fg sm:text-4xl">
                {job.role}
                <span className="text-subtle"> @ </span>
                <span className="text-accent italic">{job.company.replace(/\s+Pvt\.? Ltd\.?$/i, '')}</span>
              </h3>

              <ul className="mt-6 space-y-3.5">
                {job.points.map((point) => (
                  <li key={point} className="flex gap-4 text-base leading-relaxed text-muted sm:text-lg">
                    <span className="mt-3 h-px w-4 shrink-0 bg-accent" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>

              {job.tech?.length > 0 && <TagList items={job.tech} className="mt-7" />}
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
