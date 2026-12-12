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

function ProjectLink({ href, label, Icon, trackAs }) {
  if (!hasLink(href)) {
    return (
      <span
        className="inline-flex items-center gap-1.5 text-sm text-subtle"
        title={`${label} link coming soon`}
      >
        <Icon size={15} aria-hidden="true" />
        {label}
        <span className="sr-only">:</span>
        <span className="rounded border border-dashed border-line-strong px-1.5 py-px font-mono text-[10px] tracking-wide uppercase">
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
      className="inline-flex items-center gap-1.5 text-sm font-medium text-fg transition-colors hover:text-accent"
    >
      <Icon size={15} aria-hidden="true" />
      {label}
      <ArrowUpRight size={14} aria-hidden="true" />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

function ProjectCard({ project, index }) {
  const Icon = icons[project.icon] ?? Bot;
  return (
    <Card as="article" className="group relative flex h-full flex-col overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div className="flex items-start justify-between border-b border-line bg-gradient-to-b from-surface-2 to-surface p-6">
        <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-accent-soft text-accent">
          <Icon size={20} aria-hidden="true" />
        </span>
        <span className="font-mono text-xs text-subtle">{String(index + 1).padStart(2, '0')}</span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-semibold text-fg">
          {project.title}
          {project.subtitle && <span className="font-normal text-muted"> · {project.subtitle}</span>}
        </h3>
        <p className="mt-1 text-sm text-accent">{project.tagline}</p>

        <ul className="mt-5 space-y-3">
          {project.points.map((point) => (
            <li key={point} className="flex gap-3 text-sm leading-relaxed text-muted">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-subtle" aria-hidden="true" />
              {point}
            </li>
          ))}
        </ul>

        <TagList items={project.tech} className="mt-6" />

        <div className="min-h-6 flex-1" aria-hidden="true" />
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-5">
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
    <Card as="article" className="flex h-full flex-col p-6">
      <h4 className="font-semibold text-fg">{project.title}</h4>
      <p className="mt-1 text-sm text-accent">{project.tagline}</p>
      {project.points.map((point) => (
        <p key={point} className="mt-3 text-sm leading-relaxed text-muted">
          {point}
        </p>
      ))}
      <TagList items={project.tech} className="mt-5" />
      <div className="min-h-5 flex-1" aria-hidden="true" />
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line pt-4">
        <ProjectLink href={project.github} label="Code" Icon={GithubIcon} trackAs={`${project.title} · Code`} />
        {hasLink(project.demo) && <ProjectLink href={project.demo} label="Live demo" Icon={ExternalLink} trackAs={`${project.title} · Demo`} />}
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
      index="04"
      eyebrow="Projects"
      title="Featured work."
      intro="Selected projects across LLM applications, evaluation and production-style APIs."
    >
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {featured.map((project, i) => (
          <Reveal key={project.title} delay={i * 0.08} className="h-full">
            <ProjectCard project={project} index={i} />
          </Reveal>
        ))}
      </div>

      {more.length > 0 && (
        <div className="mt-14">
          <Reveal>
            <h3 className="mb-5 font-mono text-xs tracking-wider text-subtle uppercase">More projects</h3>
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
