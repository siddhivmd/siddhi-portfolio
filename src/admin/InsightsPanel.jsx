import { useCallback, useEffect, useState } from 'react';
import { ArrowUpRight, ChartLine, Loader2, RefreshCw } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { ErrorNote, PanelHeader } from './ui';

const ANALYTICS_URL = import.meta.env.VITE_VERCEL_ANALYTICS_URL || 'https://vercel.com/dashboard';
const DAYS = 30;

function Stat({ label, value, hint }) {
  return (
    <Card className="p-5">
      <p className="font-mono text-xs tracking-wide text-subtle uppercase">{label}</p>
      <p className="mt-2 text-3xl font-semibold tracking-tight text-fg">{value ?? '–'}</p>
      {hint && <p className="mt-1 text-xs text-subtle">{hint}</p>}
    </Card>
  );
}

function BarList({ title, rows, empty }) {
  const max = Math.max(1, ...rows.map((r) => r.recent));
  return (
    <Card className="p-5 sm:p-6">
      <h2 className="font-medium text-fg">{title}</h2>
      <p className="mt-0.5 text-xs text-subtle">Last {DAYS} days · all time</p>
      {rows.length === 0 ? (
        <p className="mt-6 text-sm text-muted">{empty}</p>
      ) : (
        <ul className="mt-5 space-y-3">
          {rows.slice(0, 8).map((r) => (
            <li key={r.event_target}>
              <div className="flex items-baseline justify-between gap-3 text-sm">
                <span className="truncate text-fg">{r.event_target || '(unknown)'}</span>
                <span className="shrink-0 font-mono text-xs text-muted">
                  {r.recent} <span className="text-subtle">· {r.total}</span>
                </span>
              </div>
              <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-surface-2">
                <div className="h-full rounded-full bg-accent" style={{ width: `${(r.recent / max) * 100}%` }} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </Card>
  );
}

export function InsightsPanel() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    const weekAgo = new Date(Date.now() - 7 * 864e5).toISOString();
    const count = (q) => q.then(({ count: n, error: e }) => { if (e) throw e; return n; });
    try {
      const [total, unread, week, summary] = await Promise.all([
        count(supabase.from('messages').select('id', { count: 'exact', head: true })),
        count(supabase.from('messages').select('id', { count: 'exact', head: true }).eq('is_read', false)),
        count(supabase.from('messages').select('id', { count: 'exact', head: true }).gte('created_at', weekAgo)),
        supabase.rpc('admin_event_summary', { p_days: DAYS }).then(({ data: rows, error: e }) => { if (e) throw e; return rows; }),
      ]);
      const byType = (t) => summary.filter((r) => r.event_type === t).map((r) => ({ ...r, recent: Number(r.recent), total: Number(r.total) }));
      const resume = byType('resume_download');
      setData({
        total, unread, week,
        resumeRecent: resume.reduce((s, r) => s + r.recent, 0),
        resumeTotal: resume.reduce((s, r) => s + r.total, 0),
        projects: byType('project_click'),
        links: byType('link_click'),
      });
    } catch (e) {
      setError(`Could not load insights: ${e.message}. If this mentions a missing table or function, run supabase/002_admin_features.sql.`);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <div>
      <PanelHeader
        title="Insights"
        description="Messages, resume downloads and what visitors click."
        actions={
          <Button variant="secondary" size="sm" onClick={load} disabled={loading}>
            <RefreshCw size={14} className={loading ? 'animate-spin' : ''} aria-hidden="true" /> Refresh
          </Button>
        }
      />
      <div className="mt-8 space-y-6">
        <ErrorNote>{error}</ErrorNote>
        {!data && loading ? (
          <p className="flex items-center gap-2 text-sm text-muted"><Loader2 size={16} className="animate-spin" aria-hidden="true" /> Loading…</p>
        ) : data && (
          <>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <Stat label="Messages" value={data.total} hint={`${data.unread} unread`} />
              <Stat label="New messages" value={data.week} hint="Last 7 days" />
              <Stat label="Resume downloads" value={data.resumeRecent} hint={`Last ${DAYS} days · ${data.resumeTotal} all time`} />
              <Card className="flex flex-col p-5">
                <p className="flex items-center gap-2 font-mono text-xs tracking-wide text-subtle uppercase">
                  <ChartLine size={13} aria-hidden="true" /> Page views
                </p>
                <p className="mt-2 text-xs leading-relaxed text-muted">Visitors, top pages, countries and referrers are in Vercel Analytics.</p>
                <a href={ANALYTICS_URL} target="_blank" rel="noopener noreferrer" className="mt-auto inline-flex items-center gap-1 pt-3 text-sm font-medium text-accent hover:underline">
                  Open Vercel Analytics <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </Card>
            </div>
            <div className="grid gap-4 lg:grid-cols-2">
              <BarList title="Project clicks" rows={data.projects} empty="No project link clicks yet." />
              <BarList title="Profile & link clicks" rows={data.links} empty="No profile link clicks yet." />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
