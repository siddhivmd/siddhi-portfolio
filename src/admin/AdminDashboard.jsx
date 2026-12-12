import { useEffect, useState } from 'react';
import { BarChart3, FilePenLine, Inbox, Settings2 } from 'lucide-react';
import { InboxPanel } from './InboxPanel';
import { InsightsPanel } from './InsightsPanel';
import { SitePanel } from './SitePanel';
import { ContentPanel } from './ContentPanel';

const TABS = [
  { id: 'inbox', label: 'Inbox', Icon: Inbox, Panel: InboxPanel },
  { id: 'insights', label: 'Insights', Icon: BarChart3, Panel: InsightsPanel },
  { id: 'site', label: 'Site', Icon: Settings2, Panel: SitePanel },
  { id: 'content', label: 'Content', Icon: FilePenLine, Panel: ContentPanel },
];

const tabFromHash = () => TABS.find((t) => `#${t.id}` === window.location.hash)?.id ?? 'inbox';

export function AdminDashboard() {
  const [tab, setTab] = useState(tabFromHash);

  useEffect(() => {
    const onHash = () => setTab(tabFromHash());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const { Panel } = TABS.find((t) => t.id === tab);

  return (
    <div>
      <nav aria-label="Admin sections" className="-mx-5 mb-10 overflow-x-auto px-5 sm:mx-0 sm:px-0">
        <ul className="flex min-w-max gap-1 rounded-xl border border-line bg-surface p-1">
          {TABS.map(({ id, label, Icon }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={tab === id ? 'page' : undefined}
                className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm transition-colors ${
                  tab === id ? 'bg-surface-2 font-medium text-fg' : 'text-muted hover:text-fg'
                }`}
              >
                <Icon size={15} aria-hidden="true" /> {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <Panel />
    </div>
  );
}
