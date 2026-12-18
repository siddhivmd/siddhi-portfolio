import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { navItems, profile } from '../../data/site';
import { useActiveSection } from '../../hooks/useActiveSection';
import { ThemeToggle } from './ThemeToggle';
import { ResumeButton } from './ResumeButton';

const sectionIds = navItems.map((item) => item.id);

/** Thin bar at the very top that fills as the visitor reads down the page. */
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-accent"
    />
  );
}

export function Navbar({ theme, onToggleTheme }) {
  const active = useActiveSection(sectionIds);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile menu with Escape or when resizing up to desktop.
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  return (
    <>
      <ScrollProgress />
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
        <a
          href="#main"
          className="sr-only rounded-md bg-surface px-3 py-2 text-sm focus:not-sr-only focus:absolute focus:top-3 focus:left-3"
        >
          Skip to content
        </a>

        <div
          className={`mx-auto max-w-6xl rounded-full border transition-all duration-500 ${
            scrolled || open
              ? 'border-line bg-surface/80 shadow-soft backdrop-blur-xl backdrop-saturate-150'
              : 'border-transparent bg-transparent'
          } ${open ? 'rounded-3xl' : ''}`}
        >
          <nav aria-label="Primary" className="flex h-14 items-center justify-between gap-4 pr-2 pl-5">
            <a href="#home" className="group flex items-baseline gap-1.5" aria-label={`${profile.name}, back to top`}>
              <span className="font-display text-2xl leading-none text-fg">{profile.firstName}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-accent transition-transform group-hover:scale-150" aria-hidden="true" />
            </a>

            <ul className="hidden items-center gap-0.5 lg:flex">
              {navItems.map(({ id, label }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    aria-current={active === id ? 'true' : undefined}
                    className={`relative block rounded-full px-3.5 py-1.5 text-sm transition-colors ${
                      active === id ? 'text-fg' : 'text-muted hover:text-fg'
                    }`}
                  >
                    {active === id && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 -z-10 rounded-full bg-surface-2"
                        transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                      />
                    )}
                    {label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-2">
              <ThemeToggle theme={theme} onToggle={onToggleTheme} />
              <div className="hidden sm:block">
                <ResumeButton size="sm" variant="primary" />
              </div>
              <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? 'Close menu' : 'Open menu'}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-line text-muted hover:text-fg lg:hidden"
              >
                {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
              </button>
            </div>
          </nav>

          <AnimatePresence>
            {open && (
              <motion.div
                id="mobile-menu"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden lg:hidden"
              >
                <ul className="flex flex-col px-3 pt-1 pb-4">
                  {navItems.map(({ id, label }) => (
                    <li key={id}>
                      <a
                        href={`#${id}`}
                        onClick={() => setOpen(false)}
                        aria-current={active === id ? 'true' : undefined}
                        className={`block rounded-2xl px-4 py-3 font-display text-2xl transition-colors ${
                          active === id ? 'bg-surface-2 text-fg' : 'text-muted hover:text-fg'
                        }`}
                      >
                        {label}
                      </a>
                    </li>
                  ))}
                  <li className="mt-3 px-1 sm:hidden">
                    <ResumeButton variant="primary" className="w-full" />
                  </li>
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>
    </>
  );
}
