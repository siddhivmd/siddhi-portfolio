import { useCallback, useEffect, useMemo, useState } from 'react';
import { Check, Download, Inbox, Loader2, Mail, MailOpen, RefreshCw, Reply, Search, StickyNote, Trash2 } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { Button, ButtonLink } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { ErrorNote, PanelHeader, dateTimeFormat, inputClass } from './ui';

const FILTERS = [
  ['all', 'All'],
  ['unread', 'Unread'],
  ['unreplied', 'Not replied'],
  ['replied', 'Replied'],
];

function toCsv(rows) {
  const cols = ['created_at', 'name', 'email', 'message', 'is_read', 'replied', 'notes'];
  const cell = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  return [cols.join(','), ...rows.map((r) => cols.map((c) => cell(r[c])).join(','))].join('\r\n');
}

function downloadCsv(rows) {
  const blob = new Blob(['\uFEFF' + toCsv(rows)], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = Object.assign(document.createElement('a'), {
    href: url,
    download: `portfolio-messages-${new Date().toISOString().slice(0, 10)}.csv`,
  });
  a.click();
  URL.revokeObjectURL(url);
}

function NoteEditor({ msg, onSave, onClose }) {
  const [draft, setDraft] = useState(msg.notes ?? '');
  const [saving, setSaving] = useState(false);
  return (
    <div className="mt-4 rounded-lg border border-line bg-surface-2 p-3">
      <label htmlFor={`note-${msg.id}`} className="mb-1.5 block text-xs font-medium text-muted">
        Private note (only you can see this)
      </label>
      <textarea id={`note-${msg.id}`} rows={3} maxLength={2000} value={draft} onChange={(e) => setDraft(e.target.value)} className={inputClass} />
      <div className="mt-2 flex justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={onClose}>Cancel</Button>
        <Button
          size="sm"
          disabled={saving}
          onClick={async () => {
            setSaving(true);
            const ok = await onSave(msg, draft.trim() || null);
            setSaving(false);
            if (ok) onClose();
          }}
        >
          {saving && <Loader2 size={14} className="animate-spin" aria-hidden="true" />} Save note
        </Button>
      </div>
    </div>
  );
}

function MessageCard({ msg, onPatch, onDelete }) {
  const [confirming, setConfirming] = useState(false);
  const [editingNote, setEditingNote] = useState(false);
  const replyHref = `mailto:${msg.email}?subject=${encodeURIComponent('Re: your message on my portfolio')}`;

  return (
    <Card as="article" className={`p-5 sm:p-6 ${msg.is_read ? '' : 'border-accent-ring/50'}`}>
      <header className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h3 className="flex items-center gap-2 font-medium text-fg">
            {!msg.is_read && <span className="h-2 w-2 shrink-0 rounded-full bg-accent" aria-label="Unread" />}
            <span className="truncate">{msg.name}</span>
            {msg.replied && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[11px] font-medium text-emerald-700 dark:text-emerald-300">
                <Check size={11} aria-hidden="true" /> Replied
              </span>
            )}
          </h3>
          <a href={`mailto:${msg.email}`} className="text-sm break-all text-muted hover:text-accent">{msg.email}</a>
        </div>
        <time dateTime={msg.created_at} className="shrink-0 font-mono text-xs text-subtle">
          {dateTimeFormat.format(new Date(msg.created_at))}
        </time>
      </header>

      <p className="mt-4 text-sm leading-relaxed whitespace-pre-wrap text-muted [overflow-wrap:anywhere]">{msg.message}</p>

      {msg.notes && !editingNote && (
        <p className="mt-4 flex gap-2 rounded-lg border border-amber-500/25 bg-amber-500/5 px-3 py-2 text-sm whitespace-pre-wrap text-fg/90">
          <StickyNote size={14} className="mt-0.5 shrink-0 text-amber-500" aria-hidden="true" />
          {msg.notes}
        </p>
      )}
      {editingNote && <NoteEditor msg={msg} onSave={(m, notes) => onPatch(m, { notes })} onClose={() => setEditingNote(false)} />}

      <footer className="mt-5 flex flex-wrap items-center gap-2 border-t border-line pt-4">
        <ButtonLink href={replyHref} variant="secondary" size="sm" onClick={() => !msg.is_read && onPatch(msg, { is_read: true })}>
          <Reply size={14} aria-hidden="true" /> Reply
        </ButtonLink>
        <Button variant="ghost" size="sm" onClick={() => onPatch(msg, { is_read: !msg.is_read })}>
          {msg.is_read ? <Mail size={14} aria-hidden="true" /> : <MailOpen size={14} aria-hidden="true" />}
          {msg.is_read ? 'Mark unread' : 'Mark read'}
        </Button>
        <Button variant="ghost" size="sm" onClick={() => onPatch(msg, msg.replied ? { replied: false } : { replied: true, is_read: true })}>
          <Check size={14} aria-hidden="true" /> {msg.replied ? 'Not replied' : 'Mark replied'}
        </Button>
        <Button variant="ghost" size="sm" onClick={() => setEditingNote((v) => !v)}>
          <StickyNote size={14} aria-hidden="true" /> {msg.notes ? 'Edit note' : 'Add note'}
        </Button>
        <div className="ml-auto flex items-center gap-2">
          {confirming ? (
            <>
              <span className="text-xs text-muted">Delete permanently?</span>
              <Button variant="ghost" size="sm" onClick={() => setConfirming(false)}>Cancel</Button>
              <Button size="sm" className="!bg-red-600 !text-white hover:!bg-red-700" onClick={() => onDelete(msg)}>Delete</Button>
            </>
          ) : (
            <Button variant="ghost" size="sm" onClick={() => setConfirming(true)} aria-label={`Delete message from ${msg.name}`}>
              <Trash2 size={14} aria-hidden="true" /> Delete
            </Button>
          )}
        </div>
      </footer>
    </Card>
  );
}

export function InboxPanel() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    const { data, error: loadError } = await supabase
      .from('messages')
      .select('id, name, email, message, is_read, replied, notes, created_at')
      .order('created_at', { ascending: false })
      .limit(1000);
    if (loadError) setError(`Could not load messages: ${loadError.message}`);
    else setMessages(data);
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  /** Optimistic update; rolls back and reports on failure. Returns true on success. */
  const patch = async (msg, changes) => {
    setMessages((list) => list.map((m) => (m.id === msg.id ? { ...m, ...changes } : m)));
    const { error: updateError } = await supabase.from('messages').update(changes).eq('id', msg.id);
    if (updateError) {
      setMessages((list) => list.map((m) => (m.id === msg.id ? msg : m)));
      setError(`Could not update message: ${updateError.message}`);
      return false;
    }
    return true;
  };

  const remove = async (msg) => {
    const previous = messages;
    setMessages((list) => list.filter((m) => m.id !== msg.id));
    const { error: deleteError } = await supabase.from('messages').delete().eq('id', msg.id);
    if (deleteError) {
      setMessages(previous);
      setError(`Could not delete message: ${deleteError.message}`);
    }
  };

  const counts = useMemo(
    () => ({
      all: messages.length,
      unread: messages.filter((m) => !m.is_read).length,
      unreplied: messages.filter((m) => !m.replied).length,
      replied: messages.filter((m) => m.replied).length,
    }),
    [messages],
  );

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return messages.filter((m) => {
      if (filter === 'unread' && m.is_read) return false;
      if (filter === 'unreplied' && m.replied) return false;
      if (filter === 'replied' && !m.replied) return false;
      if (!q) return true;
      return [m.name, m.email, m.message, m.notes].some((v) => v?.toLowerCase().includes(q));
    });
  }, [messages, filter, query]);

  return (
    <div>
      <PanelHeader
        title="Inbox"
        description="Messages from your contact form, newest first."
        actions={
          <>
            <Button variant="secondary" size="sm" onClick={() => downloadCsv(visible)} disabled={visible.length === 0}>
              <Download size={14} aria-hidden="true" /> Export CSV
            </Button>
            <Button variant="secondary" size="sm" onClick={load} disabled={loading}>
              <RefreshCw size={14} className={loading ? 'animate-spin' : ''} aria-hidden="true" /> Refresh
            </Button>
          </>
        }
      />

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1" role="group" aria-label="Filter messages">
          {FILTERS.map(([key, label]) => (
            <button
              key={key}
              type="button"
              aria-pressed={filter === key}
              onClick={() => setFilter(key)}
              className={`cursor-pointer rounded-full border px-3 py-1.5 text-xs transition-colors ${
                filter === key ? 'border-accent-ring bg-accent-soft text-accent' : 'border-line text-muted hover:text-fg'
              }`}
            >
              {label} ({counts[key]})
            </button>
          ))}
        </div>
        <label className="relative block sm:w-64">
          <span className="sr-only">Search messages</span>
          <Search size={15} className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-subtle" aria-hidden="true" />
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search name, email, text…" className={`${inputClass} pl-9`} />
        </label>
      </div>

      <div className="mt-6 space-y-4">
        <ErrorNote>{error}</ErrorNote>
        {loading && messages.length === 0 ? (
          <p className="flex items-center gap-2 py-12 text-sm text-muted">
            <Loader2 size={16} className="animate-spin" aria-hidden="true" /> Loading messages…
          </p>
        ) : visible.length === 0 ? (
          <div className="flex flex-col items-center py-16 text-center">
            <Inbox size={28} className="text-subtle" aria-hidden="true" />
            <p className="mt-3 text-sm text-muted">{query || filter !== 'all' ? 'No messages match.' : 'No messages yet.'}</p>
          </div>
        ) : (
          visible.map((msg) => <MessageCard key={msg.id} msg={msg} onPatch={patch} onDelete={remove} />)
        )}
      </div>
    </div>
  );
}
