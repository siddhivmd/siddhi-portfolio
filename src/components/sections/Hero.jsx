import { motion } from 'framer-motion';
import { ArrowRight, MapPin } from 'lucide-react';
import { useContent, useSiteSettings } from '../../context/SiteData';
import { profile } from '../../data/site';
import { ButtonLink } from '../ui/Button';
import { ResumeButton } from '../layout/ResumeButton';
import { SocialLinks } from '../layout/SocialLinks';
import { CodeCard } from './CodeCard';

const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.21, 0.47, 0.32, 0.98] },
});

export function Hero() {
  const hero = useContent('hero');
  const settings = useSiteSettings();
  return (
    <section id="home" aria-labelledby="home-heading" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div className="bg-grid pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
      <div
        className="pointer-events-none absolute top-0 left-1/2 -z-10 h-[420px] w-[820px] max-w-full -translate-x-1/2 bg-[radial-gradient(closest-side,var(--accent-soft),transparent)]"
        aria-hidden="true"
      />

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 [&>*]:min-w-0 px-5 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div>
          <motion.div {...fadeUp(0)} className="flex flex-wrap items-center gap-2">
            {/* Toggled from /admin → Site */}
            {settings?.open_to_work && (
              <p className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:hidden" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                </span>
                {settings.open_to_work_text}
              </p>
            )}
            <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3 py-1 text-xs text-muted backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              {hero.eyebrow}
            </p>
          </motion.div>

          <motion.h1
            {...fadeUp(0.08)}
            id="home-heading"
            className="mt-6 text-4xl leading-[1.08] font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl"
          >
            {hero.headline}{' '}
            <span className="bg-gradient-to-r from-accent to-fg bg-clip-text text-transparent">{hero.headlineAccent}</span>
          </motion.h1>

          <motion.p {...fadeUp(0.16)} className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {hero.intro}
          </motion.p>

          <motion.p {...fadeUp(0.2)} className="mt-4 flex items-center gap-1.5 text-sm text-subtle">
            <MapPin size={14} aria-hidden="true" />
            {profile.location}
          </motion.p>

          <motion.div {...fadeUp(0.24)} className="mt-9 flex flex-wrap items-center gap-3">
            <ButtonLink href="#projects" variant="primary">
              View My Projects
              <ArrowRight size={16} aria-hidden="true" />
            </ButtonLink>
            <ResumeButton variant="secondary" />
          </motion.div>

          <motion.div {...fadeUp(0.3)} className="mt-8">
            <SocialLinks includeEmail />
          </motion.div>
        </div>

        <CodeCard />
      </div>
    </section>
  );
}
