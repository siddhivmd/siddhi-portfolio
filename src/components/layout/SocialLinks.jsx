import { Mail } from 'lucide-react';
import { GithubIcon, LeetcodeIcon, LinkedinIcon, MediumIcon, XIcon } from '../ui/BrandIcons';
import { links, profile } from '../../data/site';
import { hasLink } from '../../lib/links';
import { trackEvent } from '../../lib/publicApi';

/** Icon links for GitHub, LinkedIn and email. Links left empty in site.js are hidden. */
export function SocialLinks({ includeEmail = false, className = '' }) {
  const items = [
    hasLink(links.github) && { href: links.github, label: 'GitHub', Icon: GithubIcon, external: true },
    hasLink(links.linkedin) && { href: links.linkedin, label: 'LinkedIn', Icon: LinkedinIcon, external: true },
    hasLink(links.x) && { href: links.x, label: 'X (Twitter)', Icon: XIcon, external: true },
    hasLink(links.medium) && { href: links.medium, label: 'Medium', Icon: MediumIcon, external: true },
    hasLink(links.leetcode) && { href: links.leetcode, label: 'LeetCode', Icon: LeetcodeIcon, external: true },
    includeEmail && { href: `mailto:${profile.email}`, label: 'Email', Icon: Mail },
  ].filter(Boolean);

  return (
    <ul className={`flex items-center gap-2 ${className}`}>
      {items.map(({ href, label, Icon, external }) => (
        <li key={label}>
          <a
            href={href}
            aria-label={label}
            title={label}
            {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
            onClick={() => trackEvent('link_click', label)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface/60 text-muted transition-all hover:-translate-y-0.5 hover:border-accent-ring hover:text-accent"
          >
            <Icon size={18} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}
