import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { links } from '../../data/site';
import { hasLink } from '../../lib/links';
import { trackEvent } from '../../lib/publicApi';
import { Section } from '../ui/Section';
import { Reveal } from '../ui/Reveal';
import { Card } from '../ui/Card';
import { useContent } from '../../context/SiteData';
import { MediumIcon } from '../ui/BrandIcons';

const dateFormat = new Intl.DateTimeFormat(undefined, { year: 'numeric', month: 'short', day: 'numeric' });

/**
 * Latest Medium articles, loaded from /api/medium.
 * Renders nothing until there is at least one article, so it never shows an empty section.
 */
export function Writing() {
  const [posts, setPosts] = useState([]);
  const intros = useContent('sectionIntros');

  useEffect(() => {
    let alive = true;
    fetch('/api/medium')
      .then((res) => (res.ok ? res.json() : { posts: [] }))
      .then((data) => alive && setPosts(Array.isArray(data.posts) ? data.posts : []))
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  if (posts.length === 0) return null;

  return (
    <Section
      id="writing"
      eyebrow="Writing"
      title={
        <>
          Notes &amp; <em>writing</em>.
        </>
      }
      intro={intros.writing}
    >
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post, i) => (
          <Reveal key={post.link} delay={i * 0.08} className="h-full">
            <Card
              as="a"
              href={post.link}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('link_click', `Medium · ${post.title}`)}
              className="group flex h-full flex-col overflow-hidden hover:-translate-y-1"
            >
              {post.image && (
                <img
                  src={post.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="aspect-[16/9] w-full border-b border-line object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              )}
              <div className="relative flex flex-1 flex-col bg-surface p-7">
                <time dateTime={post.published} className="text-xs font-medium text-subtle">
                  {dateFormat.format(new Date(post.published))}
                </time>
                <h3 className="mt-2 font-display text-2xl leading-snug text-fg transition-colors group-hover:text-accent">{post.title}</h3>
                {post.excerpt && <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">{post.excerpt}</p>}
                <span className="mt-auto inline-flex items-center gap-1 pt-6 text-sm font-medium text-accent">
                  Read on Medium <ArrowUpRight size={14} aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </span>
              </div>
            </Card>
          </Reveal>
        ))}
      </div>

      {hasLink(links.medium) && (
        <Reveal className="mt-8">
          <a
            href={links.medium}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-fg"
          >
            <MediumIcon size={16} /> All articles on Medium <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </Reveal>
      )}
    </Section>
  );
}
