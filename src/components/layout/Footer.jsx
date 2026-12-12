import { footer } from '../../data/content';
import { navItems, profile } from '../../data/site';
import { SocialLinks } from './SocialLinks';

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="font-medium text-fg">{profile.name}</p>
            <p className="mt-1 text-sm text-muted">{profile.shortTitle}</p>
            <SocialLinks includeEmail className="mt-5" />
          </div>

          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-10 gap-y-2 sm:grid-cols-4">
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

        <div className="mt-12 flex flex-col gap-2 border-t border-line pt-6 text-xs text-subtle sm:flex-row sm:justify-between">
          <p>
            © {year} {profile.name}. All rights reserved.
          </p>
          <p className="font-mono">{footer.closingLine}</p>
        </div>
      </div>
    </footer>
  );
}
