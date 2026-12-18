import { Reveal } from './Reveal';

/**
 * Consistent section wrapper: anchor id, small eyebrow, serif heading, optional intro.
 * Wrap a word of `title` in <em> for the italic accent, e.g. title={<>Featured <em>work</em>.</>}
 * `tone` ('clay' | 'sage' | 'mist') paints the section as a full-width pale band.
 */
const tones = {
  clay: 'bg-wash-clay border-y border-line',
  sage: 'bg-wash-sage border-y border-line',
  mist: 'bg-wash-mist border-y border-line',
};

export function Section({ id, eyebrow, title, intro, children, tone, className = '' }) {
  const headingId = `${id}-heading`;
  return (
    <section id={id} aria-labelledby={headingId} className={`py-24 sm:py-32 ${tones[tone] ?? ''} ${className}`}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="mb-14 grid gap-6 lg:mb-16 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-16">
          <div>
            <p className="mb-5 inline-flex items-center gap-3 text-sm font-medium text-accent">
              <span className="h-px w-8 bg-accent" aria-hidden="true" />
              {eyebrow}
            </p>
            <h2
              id={headingId}
              className="font-display text-5xl leading-[1.02] tracking-tight text-balance sm:text-6xl [&_em]:text-accent"
            >
              {title}
            </h2>
          </div>
          {intro && <p className="max-w-md text-base leading-relaxed text-muted sm:text-lg lg:pb-2">{intro}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
