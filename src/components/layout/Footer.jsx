import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { footer } from '../../data/content';
import { navItems, profile } from '../../data/site';
import { SocialLinks } from './SocialLinks';

/** Floating "back to top" button that appears once the visitor is well into the page. */
function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 1.2);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.a
          href="#home"
          aria-label="Back to top"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          className="fixed right-5 bottom-5 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full border border-line bg-surface/90 text-fg shadow-soft backdrop-blur transition-colors hover:border-accent hover:bg-accent hover:text-bg sm:right-8 sm:bottom-8"
        >
          <ArrowUp size={18} aria-hidden="true" />
        </motion.a>
      )}
    </AnimatePresence>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden border-t border-line bg-surface">
      <div className="mx-auto max-w-6xl px-5 pt-20 pb-10 sm:px-8">
        <div className="flex flex-col gap-12 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-medium text-subtle">Thanks for scrolling this far.</p>
            <a
              href={`mailto:${profile.email}`}
              className="group mt-3 inline-flex items-center gap-3 font-display text-5xl leading-none text-fg transition-colors hover:text-accent sm:text-7xl"
            >
              Let&apos;s <em className="text-accent">talk</em>
              <ArrowUpRight
                className="h-10 w-10 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 sm:h-14 sm:w-14"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </a>
            <SocialLinks includeEmail className="mt-8" />
          </div>

          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-12 gap-y-3 sm:grid-cols-3">
              {navItems.map(({ id, label }) => (
                <li key={id}>
                  <a href={`#${id}`} className="text-sm text-muted transition-colors hover:text-fg">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-16 flex flex-col gap-2 border-t border-line pt-6 text-sm text-subtle sm:flex-row sm:justify-between">
          <p>
            © {year} {profile.name}
          </p>
          <p className="font-display text-base italic">{footer.closingLine}</p>
        </div>
      </div>
      <BackToTop />
    </footer>
  );
}
