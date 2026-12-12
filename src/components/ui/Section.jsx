import { Reveal } from './Reveal';

/** Consistent section wrapper: anchor id, numbered eyebrow, heading, optional intro. */
export function Section({ id, index, eyebrow, title, intro, children, className = '' }) {
  const headingId = `${id}-heading`;
  return (
    <section id={id} aria-labelledby={headingId} className={`py-20 sm:py-28 ${className}`}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="mb-12 max-w-2xl">
          <p className="mb-3 font-mono text-xs tracking-wider text-accent uppercase">
            {index && <span className="text-subtle">{index} / </span>}
            {eyebrow}
          </p>
          <h2 id={headingId} className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            {title}
          </h2>
          {intro && <p className="mt-4 text-base leading-relaxed text-muted">{intro}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
