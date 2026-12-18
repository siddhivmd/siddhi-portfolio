import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, MapPin, Sparkles } from 'lucide-react';
import { useContent, useSiteSettings } from '../../context/SiteData';
import { profile } from '../../data/site';
import { ButtonLink } from '../ui/Button';
import { ResumeButton } from '../layout/ResumeButton';
import { SocialLinks } from '../layout/SocialLinks';

const ease = [0.16, 1, 0.3, 1];
const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease },
});

function Portrait({ eyebrow }) {
  return (
    <motion.figure
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.1, delay: 0.2, ease }}
      className="relative mx-auto w-full max-w-[22rem] lg:max-w-none"
    >
      {/* Warm halo behind the photo */}
      <div
        className="absolute -inset-10 -z-10 rounded-full bg-[radial-gradient(closest-side,var(--accent-soft),transparent)] blur-2xl"
        aria-hidden="true"
      />
      <div className="overflow-hidden rounded-t-[999px] rounded-b-[2.5rem] border border-line-strong bg-surface-2 p-2 shadow-soft">
        <img
          src={profile.photo}
          alt={`Portrait of ${profile.name}`}
          width="640"
          height="800"
          fetchPriority="high"
          decoding="async"
          className="aspect-[4/5] w-full rounded-t-[999px] rounded-b-[2rem] object-cover"
        />
      </div>

      {/* Floating note: what she's doing right now */}
      <motion.div
        {...fadeUp(0.7)}
        className="absolute -bottom-6 -left-4 max-w-[15rem] rounded-2xl border border-line bg-surface/90 px-4 py-3 shadow-soft backdrop-blur sm:-left-10"
      >
        <p className="flex items-center gap-2 text-[11px] font-medium tracking-wide text-subtle uppercase">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sage opacity-60 motion-reduce:hidden" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-sage" />
          </span>
          Right now
        </p>
        <p className="mt-1 text-sm leading-snug font-medium text-fg">{eyebrow}</p>
      </motion.div>

      <motion.div
        {...fadeUp(0.85)}
        className="absolute top-10 -right-3 hidden rotate-3 items-center gap-2 rounded-full border border-line bg-surface/90 px-3.5 py-2 text-xs font-medium text-fg shadow-soft backdrop-blur sm:inline-flex lg:-right-6"
        aria-hidden="true"
      >
        <Sparkles size={14} className="text-accent" />
        Python · APIs · AI/ML
      </motion.div>
    </motion.figure>
  );
}

export function Hero() {
  const hero = useContent('hero');
  const settings = useSiteSettings();
  return (
    <section
      id="home"
      aria-labelledby="home-heading"
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden pt-28 pb-24 sm:pt-32"
    >
      <div
        className="pointer-events-none absolute -top-40 -right-40 -z-10 h-[38rem] w-[38rem] rounded-full bg-[radial-gradient(closest-side,var(--accent-soft),transparent)]"
        aria-hidden="true"
      />

      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-16 px-5 sm:px-8 lg:grid-cols-[1.25fr_1fr] lg:gap-20 [&>*]:min-w-0">
        <div>
          <motion.div {...fadeUp(0)} className="flex flex-wrap items-center gap-3">
            <p className="font-display text-2xl text-muted italic sm:text-3xl">
              Hi, I&apos;m {profile.firstName}
              <motion.span
                className="ml-2 inline-block origin-[70%_70%] not-italic"
                animate={{ rotate: [0, 16, -8, 16, 0] }}
                transition={{ duration: 1.6, delay: 1, ease: 'easeInOut' }}
                aria-hidden="true"
              >
                👋
              </motion.span>
            </p>
            {/* Toggled from /admin → Site */}
            {settings?.open_to_work && (
              <p className="inline-flex items-center gap-2 rounded-full bg-sage/15 px-3 py-1 text-xs font-medium text-sage">
                <span className="h-1.5 w-1.5 rounded-full bg-sage" aria-hidden="true" />
                {settings.open_to_work_text}
              </p>
            )}
          </motion.div>

          <motion.h1
            {...fadeUp(0.1)}
            id="home-heading"
            className="mt-5 font-display text-[3.4rem] leading-[0.98] tracking-tight text-balance sm:text-7xl lg:text-[5.6rem]"
          >
            {hero.headline} <em className="text-accent">{hero.headlineAccent}</em>
          </motion.h1>

          <motion.p {...fadeUp(0.2)} className="mt-8 max-w-xl text-lg leading-relaxed text-muted">
            {hero.intro}
          </motion.p>

          <motion.div {...fadeUp(0.3)} className="mt-10 flex flex-wrap items-center gap-3">
            <ButtonLink href="#projects" variant="primary">
              See my work
              <ArrowRight size={16} aria-hidden="true" />
            </ButtonLink>
            <ResumeButton variant="secondary" />
          </motion.div>

          <motion.div {...fadeUp(0.4)} className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            <SocialLinks includeEmail />
            <p className="flex items-center gap-1.5 text-sm text-subtle">
              <MapPin size={14} aria-hidden="true" />
              {profile.location}
            </p>
          </motion.div>
        </div>

        <Portrait eyebrow={hero.eyebrow} />
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs tracking-widest text-subtle uppercase transition-colors hover:text-accent md:flex"
      >
        Scroll
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="inline-flex h-9 w-6 items-start justify-center rounded-full border border-line-strong pt-1.5"
          aria-hidden="true"
        >
          <ArrowDown size={12} />
        </motion.span>
      </motion.a>
    </section>
  );
}
