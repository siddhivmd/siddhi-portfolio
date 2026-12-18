import { ArrowUpRight, Bot, ExternalLink, ShieldCheck, Stethoscope } from 'lucide-react';
import { useContent } from '../../context/SiteData';
import { trackEvent } from '../../lib/publicApi';
import { hasLink } from '../../lib/links';
import { Section } from '../ui/Section';
import { Reveal } from '../ui/Reveal';
import { Card } from '../ui/Card';
import { TagList } from '../ui/Tag';
import { GithubIcon } from '../ui/BrandIcons';

const icons = { bot: Bot, clinic: Stethoscope, shield: ShieldCheck };

// Each featured card gets its own soft color wash so the stack reads as distinct pieces of work.
const washes = [
  'bg-[radial-gradient(120%_90%_at_10%_0%,var(--accent-soft),transparent_60%),radial-gradient(90%_80%_at_100%_100%,rgb(95_122_99/0.16),transparent_60%)]',
  'bg-[radial-gradient(120%_90%_at_90%_0%,rgb(95_122_99/0.2),transparent_60%),radial-gradient(90%_80%_at_0%_100%,var(--accent-soft),transparent_60%)]',
  'bg-[radial-gradient(120%_100%_at_50%_0%,var(--accent-soft),transparent_65%),radial-gradient(80%_70%_at_0%_100%,rgb(180_140_60/0.14),transparent_60%)]',
];

function ProjectLink({ href, label, Icon, trackAs }) {
  if (!hasLink(href)) {
    return (
      <span className="inline-flex items-center gap-1.5 text-sm text-subtle" title={`${label} link coming soon`}>
        <Icon size={15} aria-hidden="true" />
        {label}
        <span className="sr-only">:</span>
        <span className="rounded-full bg-surface-2 px-2 py-0.5 text-[10px] font-medium tracking-wide uppercase">
          Coming soon
        </span>
      </span>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent('project_click', trackAs)}
      className="group/link inline-flex items-center gap-1.5 rounded-full border border-line-strong px-4 py-2 text-sm font-medium text-fg transition-all hover:border-accent hover:bg-accent hover:text-bg"
    >
      <Icon size={15} aria-hidden="true" />
      {label}
      <ArrowUpRight
        size={14}
        className="transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
        aria-hidden="true"
      />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

function ProjectCard({ project, index }) {
  const Icon = icons[project.icon] ?? Bot;
  return (
    <Card as="article" className="group grid overflow-hidden lg:min-h-[30rem] lg:grid-cols-[0.85fr_1.15fr]">
      {/* Visual panel */}
      <div
        className={`relative flex flex-col justify-between gap-10 border-b border-line p-8 sm:p-10 lg:border-r lg:border-b-0 ${
          washes[index % washes.length]
        }`}
      >
        <div className="flex items-start justify-between">
          <span className="font-display text-7xl leading-none text-fg/15 sm:text-8xl">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-line bg-surface/80 text-accent shadow-soft backdrop-blur transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-105">
            <Icon size={26} aria-hidden="true" />
          </span>
        </div>
        <div>
          {project.subtitle && (
            <p className="mb-2 text-xs font-medium tracking-wider text-subtle uppercase">{project.subtitle}</p>
          )}
          <p className="font-display text-3xl leading-tight text-fg italic sm:text-4xl">{project.tagline}</p>
        </div>
      </div>

      {/* Details */}
      <div className="flex flex-col p-8 sm:p-10">
        <h3 className="font-display text-4xl leading-tight text-fg sm:text-5xl">{project.title}</h3>

        <ul className="mt-6 space-y-3">
          {project.points.map((point) => (
            <li key={point} className="flex gap-4 text-base leading-relaxed text-muted">
              <span className="mt-3 h-px w-3 shrink-0 bg-accent" aria-hidden="true" />
              {point}
            </li>
          ))}
        </ul>

        <TagList items={project.tech} className="mt-7" />

        <div className="min-h-8 flex-1" aria-hidden="true" />
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <ProjectLink href={project.github} label="Code" Icon={GithubIcon} trackAs={`${project.title} · Code`} />
          <ProjectLink href={project.demo} label="Live demo" Icon={ExternalLink} trackAs={`${project.title} · Demo`} />
        </div>
      </div>
    </Card>
  );
}

/** Compact card for the secondary "More projects" row. */
function MiniProjectCard({ project }) {
  return (
    <Card as="article" className="flex h-full flex-col p-7 hover:-translate-y-1">
      <h4 className="font-display text-3xl text-fg">{project.title}</h4>
      <p className="mt-1 text-sm font-medium text-accent">{project.tagline}</p>
      {project.points.map((point) => (
        <p key={point} className="mt-4 text-base leading-relaxed text-muted">
          {point}
        </p>
      ))}
      <TagList items={project.tech} className="mt-6" />
      <div className="min-h-6 flex-1" aria-hidden="true" />
      <div className="flex flex-wrap items-center gap-3">
        <ProjectLink href={project.github} label="Code" Icon={GithubIcon} trackAs={`${project.title} · Code`} />
        {hasLink(project.demo) && (
          <ProjectLink href={project.demo} label="Live demo" Icon={ExternalLink} trackAs={`${project.title} · Demo`} />
        )}
      </div>
    </Card>
  );
}

export function Projects() {
  const projects = useContent('projects');
  const featured = projects.filter((p) => !p.more);
  const more = projects.filter((p) => p.more);
  return (
    <Section
      id="projects"
      eyebrow="Selected work"
      title={
        <>
          Things I&apos;ve <em>built</em>.
        </>
      }
      intro="Selected projects across LLM applications, evaluation and production-style APIs."
    >
      {/* On large screens each card sticks a little lower than the last, so they stack as you scroll. */}
      <ol className="space-y-8 lg:space-y-16">
        {featured.map((project, i) => (
          <li key={project.title} className="lg:sticky" style={{ top: `${6.5 + i * 1.75}rem` }}>
            <Reveal>
              <ProjectCard project={project} index={i} />
            </Reveal>
          </li>
        ))}
      </ol>

      {more.length > 0 && (
        <div className="mt-24">
          <Reveal>
            <h3 className="mb-6 inline-flex items-center gap-3 text-sm font-medium text-accent">
              <span className="h-px w-8 bg-accent" aria-hidden="true" />
              More projects
            </h3>
          </Reveal>
          <div className="grid gap-5 md:grid-cols-2">
            {more.map((project, i) => (
              <Reveal key={project.title} delay={i * 0.08} className="h-full">
                <MiniProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </div>
      )}
    </Section>
  );
}
