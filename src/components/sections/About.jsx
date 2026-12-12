import { useContent } from '../../context/SiteData';
import { profile } from '../../data/site';
import { Section } from '../ui/Section';
import { Reveal } from '../ui/Reveal';
import { Card } from '../ui/Card';

function Portrait() {
  return (
    <figure className="relative mx-auto w-full max-w-xs lg:mx-0">
      <div
        className="absolute -inset-3 -z-10 rounded-[1.75rem] bg-[radial-gradient(closest-side,var(--accent-soft),transparent)] blur-xl"
        aria-hidden="true"
      />
      <div className="overflow-hidden rounded-2xl border border-line-strong bg-surface-2 p-1.5">
        <img
          src={profile.photo}
          alt={`Portrait of ${profile.name}`}
          width="640"
          height="800"
          loading="lazy"
          decoding="async"
          className="aspect-[4/5] w-full rounded-xl object-cover"
        />
      </div>
    </figure>
  );
}

export function About() {
  const about = useContent('about');
  return (
    <Section id="about" index="01" eyebrow="About" title="Engineer by training, builder by habit.">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[300px_1fr] lg:gap-16">
        <Reveal>
          <Portrait />
        </Reveal>

        <div className="min-w-0">
          <Reveal className="space-y-5 text-base leading-relaxed text-muted sm:text-lg" delay={0.05}>
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>

          <Reveal delay={0.1} className="mt-10">
            <Card as="dl" className="grid sm:grid-cols-2">
              {about.facts.map(({ label, value }, i) => (
                <div
                  key={label}
                  className={`px-6 py-4 ${i > 0 ? 'border-t border-line' : ''} ${
                    i === 1 ? 'sm:border-t-0' : ''
                  } ${i % 2 === 1 ? 'sm:border-l' : ''}`}
                >
                  <dt className="font-mono text-xs tracking-wide text-subtle uppercase">{label}</dt>
                  <dd className="mt-1 text-sm font-medium text-fg">{value}</dd>
                </div>
              ))}
            </Card>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
