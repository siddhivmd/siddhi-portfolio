import { ArrowLeft } from 'lucide-react';
import { ThemeToggle } from '../components/layout/ThemeToggle';
import { useTheme } from '../hooks/useTheme';

export function AdminLayout({ actions, children }) {
  const { theme, toggleTheme } = useTheme();
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-line bg-bg/75 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-5 sm:px-8">
          <div className="flex items-center gap-3">
            <a href="/" className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-fg">
              <ArrowLeft size={15} aria-hidden="true" />
              Site
            </a>
            <span className="text-line-strong" aria-hidden="true">/</span>
            <span className="font-mono text-sm font-medium text-fg">admin</span>
          </div>
          <div className="flex items-center gap-2">
            {actions}
            <ThemeToggle theme={theme} onToggle={toggleTheme} />
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-14">{children}</main>
    </div>
  );
}
