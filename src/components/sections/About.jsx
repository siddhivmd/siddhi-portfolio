import { useContent } from '../../context/SiteData';
import { Section } from '../ui/Section';
import { Reveal } from '../ui/Reveal';

export function About() {
  const about = useContent('about');
  const [lead, ...rest] = about.paragraphs;
  return (
    <Section
      id="about"
      eyebrow="About me"
      title={
        <>
          Engineer by training, <em>builder</em> by habit.
        </>
      }
    >
      <div className="grid grid-cols-1 gap-14 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
        <div className="min-w-0">
          {lead && (
            <Reveal as="p" className="text-2xl leading-snug text-fg sm:text-[1.7rem]">
              {lead}
            </Reveal>
          )}
          <Reveal className="mt-8 space-y-5 text-lg leading-relaxed text-muted" delay={0.08}>
            {rest.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>
        </div>

        <Reveal delay={0.15} className="lg:pt-2">
          <dl className="divide-y divide-line border-y border-line">
            {about.facts.map(({ label, value }) => (
              <div key={label} className="flex flex-col gap-1 py-5">
                <dt className="text-xs font-medium tracking-wider text-subtle uppercase">{label}</dt>
                <dd className="font-display text-2xl leading-tight text-fg">{value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </Section>
  );
}
