import { useCallback, useEffect, useState } from 'react';
import { ArrowDown, ArrowUp, Loader2, Plus, RotateCcw, Save, Trash2 } from 'lucide-react';
import { supabase } from '../lib/supabase';
import * as defaults from '../data/content';
import { CONTENT_SECTIONS, SECTION_BY_KEY, normalizeSection } from '../lib/contentSchema';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { ErrorNote, PanelHeader, SuccessNote, dateTimeFormat, inputClass } from './ui';

// ── Converting between stored values and editable form strings ──
// Lists are edited as plain text (one per line / comma-separated) so typing feels natural.

function toForm(field, value) {
  switch (field.type) {
    case 'select':
      return value || field.options[0];
    case 'lines':
      return (value ?? []).join('\n');
    case 'tags':
      return (value ?? []).join(', ');
    case 'pairs':
      return (value ?? []).map((p) => `${p.label}: ${p.value}`).join('\n');
    case 'checkbox':
      return Boolean(value);
    default:
      return value ?? '';
  }
}

function fromForm(field, value) {
  switch (field.type) {
    case 'lines':
      return value.split('\n').map((s) => s.trim()).filter(Boolean);
    case 'tags':
      return value.split(',').map((s) => s.trim()).filter(Boolean);
    case 'pairs':
      return value
        .split('\n')
        .map((line) => {
          const i = line.indexOf(':');
          return i > 0 ? { label: line.slice(0, i).trim(), value: line.slice(i + 1).trim() } : null;
        })
        .filter(Boolean);
    default:
      return value;
  }
}

const itemToForm = (fields, item) => Object.fromEntries(fields.map((f) => [f.name, toForm(f, item?.[f.name])]));
const itemFromForm = (fields, item) => Object.fromEntries(fields.map((f) => [f.name, fromForm(f, item[f.name])]));

function toFormValue(section, value) {
  return section.kind === 'list' ? value.map((item) => itemToForm(section.fields, item)) : itemToForm(section.fields, value);
}

function fromFormValue(section, form) {
  return section.kind === 'list' ? form.map((item) => itemFromForm(section.fields, item)) : itemFromForm(section.fields, form);
}

// ── Field + item editors ──

function Field({ field, value, onChange, idPrefix }) {
  const id = `${idPrefix}-${field.name}`;
  if (field.type === 'checkbox') {
    return (
      <label htmlFor={id} className="flex cursor-pointer items-center gap-2.5 text-sm text-fg">
        <input id={id} type="checkbox" checked={value} onChange={(e) => onChange(e.target.checked)} className="h-4 w-4 accent-[var(--accent)]" />
        {field.label}
      </label>
    );
  }
  const multiline = ['textarea', 'lines', 'pairs'].includes(field.type);
  return (
    <div className={multiline ? 'sm:col-span-2' : ''}>
      <label htmlFor={id} className="mb-1.5 block text-xs font-medium text-muted">{field.label}</label>
      {field.type === 'select' ? (
        <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className={inputClass}>
          {field.options.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      ) : multiline ? (
        <textarea id={id} rows={field.type === 'textarea' ? 3 : 4} value={value} onChange={(e) => onChange(e.target.value)} className={`${inputClass} resize-y`} />
      ) : (
        <input id={id} type={field.type === 'url' ? 'url' : 'text'} value={value} onChange={(e) => onChange(e.target.value)} className={inputClass} placeholder={field.type === 'url' ? 'https://…' : ''} />
      )}
    </div>
  );
}

function FieldGrid({ fields, value, onChange, idPrefix }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {fields.map((f) => (
        <Field key={f.name} field={f} idPrefix={idPrefix} value={value[f.name]} onChange={(v) => onChange({ ...value, [f.name]: v })} />
      ))}
    </div>
  );
}

function ListEditor({ section, items, onChange }) {
  const move = (i, d) => {
    const next = [...items];
    [next[i], next[i + d]] = [next[i + d], next[i]];
    onChange(next);
  };
  return (
    <div className="space-y-3">
      {items.map((item, i) => (
        <details key={i} className="group rounded-xl border border-line bg-surface" open={!item[section.itemLabel]}>
          <summary className="flex cursor-pointer list-none items-center gap-3 px-4 py-3 text-sm">
            <span className="font-mono text-xs text-subtle">{String(i + 1).padStart(2, '0')}</span>
            <span className="flex-1 truncate font-medium text-fg">{item[section.itemLabel] || 'New item'}</span>
            <span className="flex gap-1" onClick={(e) => e.preventDefault()}>
              <Button variant="ghost" size="sm" className="!h-8 !px-2" disabled={i === 0} onClick={() => move(i, -1)} aria-label="Move up"><ArrowUp size={14} /></Button>
              <Button variant="ghost" size="sm" className="!h-8 !px-2" disabled={i === items.length - 1} onClick={() => move(i, 1)} aria-label="Move down"><ArrowDown size={14} /></Button>
              <Button variant="ghost" size="sm" className="!h-8 !px-2 hover:!text-red-500" onClick={() => onChange(items.filter((_, j) => j !== i))} aria-label="Remove item"><Trash2 size={14} /></Button>
            </span>
          </summary>
          <div className="border-t border-line p-4">
            <FieldGrid fields={section.fields} value={item} idPrefix={`${section.key}-${i}`} onChange={(v) => onChange(items.map((it, j) => (j === i ? v : it)))} />
          </div>
        </details>
      ))}
      <Button variant="secondary" size="sm" onClick={() => onChange([...items, itemToForm(section.fields, {})])}>
        <Plus size={14} aria-hidden="true" /> Add item
      </Button>
    </div>
  );
}

// ── Panel ──

export function ContentPanel() {
  const [key, setKey] = useState(CONTENT_SECTIONS[0].key);
  const [rows, setRows] = useState(null); // { key: { value, updated_at } }
  const [form, setForm] = useState(null);
  const [dirty, setDirty] = useState(false);
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState({ error: '', ok: '' });
  const section = SECTION_BY_KEY[key];

  const load = useCallback(async () => {
    const { data, error } = await supabase.from('site_content').select('key, value, updated_at');
    if (error) {
      setStatus({ error: `Could not load content: ${error.message}. Have you run supabase/002_admin_features.sql?`, ok: '' });
      setRows({});
      return;
    }
    setRows(Object.fromEntries(data.map((r) => [r.key, r])));
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  // (Re)build the form whenever the section or saved rows change.
  useEffect(() => {
    if (!rows) return;
    const saved = rows[key] && normalizeSection(key, rows[key].value);
    setForm(toFormValue(section, saved ?? normalizeSection(key, defaults[key]) ?? defaults[key]));
    setDirty(false);
  }, [key, rows, section]);

  const switchSection = (next) => {
    if (dirty && !window.confirm('You have unsaved changes. Discard them?')) return;
    setStatus({ error: '', ok: '' });
    setKey(next);
  };

  const edit = (next) => {
    setForm(next);
    setDirty(true);
  };

  const save = async () => {
    const value = normalizeSection(key, fromFormValue(section, form));
    if (!value) return setStatus({ error: 'Nothing to save.', ok: '' });
    if (section.kind === 'list' && value.length < form.length) {
      return setStatus({ error: `Every item needs a "${section.fields.find((f) => f.name === section.itemLabel).label}". Fill it in or remove the empty item.`, ok: '' });
    }
    setBusy(true);
    const { error } = await supabase.from('site_content').upsert({ key, value, updated_at: new Date().toISOString() });
    setBusy(false);
    if (error) return setStatus({ error: `Could not save: ${error.message}`, ok: '' });
    setStatus({ error: '', ok: `${section.label} saved. It's live: visitors see it on their next page load.` });
    await load();
  };

  const reset = async () => {
    if (!window.confirm(`Reset "${section.label}" to the version in src/data/content.js? Your edits to this section will be deleted.`)) return;
    setBusy(true);
    const { error } = await supabase.from('site_content').delete().eq('key', key);
    setBusy(false);
    if (error) return setStatus({ error: `Could not reset: ${error.message}`, ok: '' });
    setStatus({ error: '', ok: `${section.label} reset to the default from content.js.` });
    await load();
  };

  const savedRow = rows?.[key];

  return (
    <div>
      <PanelHeader title="Content" description="Edit any section of your site. Saved changes go live without a redeploy." />

      <div className="mt-8 flex flex-wrap gap-1.5" role="group" aria-label="Section">
        {CONTENT_SECTIONS.map((s) => (
          <button
            key={s.key}
            type="button"
            aria-pressed={key === s.key}
            onClick={() => switchSection(s.key)}
            className={`cursor-pointer rounded-full border px-3 py-1.5 text-xs transition-colors ${
              key === s.key ? 'border-accent-ring bg-accent-soft text-accent' : 'border-line text-muted hover:text-fg'
            }`}
          >
            {s.label}
            {rows?.[s.key] && <span className="ml-1.5 inline-block h-1.5 w-1.5 rounded-full bg-amber-500 align-middle" title="Edited" />}
          </button>
        ))}
      </div>

      <div className="mt-6 space-y-4">
        <ErrorNote>{status.error}</ErrorNote>
        <SuccessNote>{status.ok}</SuccessNote>

        {!form ? (
          <p className="flex items-center gap-2 text-sm text-muted"><Loader2 size={16} className="animate-spin" aria-hidden="true" /> Loading…</p>
        ) : (
          <Card className="p-5 sm:p-6">
            <p className="mb-5 text-xs text-subtle">
              {savedRow
                ? `Edited version · last saved ${dateTimeFormat.format(new Date(savedRow.updated_at))}`
                : 'Showing the default from src/data/content.js (not edited yet)'}
            </p>
            {section.kind === 'list' ? (
              <ListEditor section={section} items={form} onChange={edit} />
            ) : (
              <FieldGrid fields={section.fields} value={form} idPrefix={key} onChange={edit} />
            )}
            <div className="mt-6 flex flex-wrap items-center justify-end gap-2 border-t border-line pt-5">
              {dirty && <span className="mr-auto text-xs text-amber-600 dark:text-amber-400">Unsaved changes</span>}
              {savedRow && (
                <Button variant="ghost" size="sm" onClick={reset} disabled={busy}>
                  <RotateCcw size={14} aria-hidden="true" /> Reset to default
                </Button>
              )}
              <Button size="sm" onClick={save} disabled={busy || !dirty}>
                {busy ? <Loader2 size={14} className="animate-spin" aria-hidden="true" /> : <Save size={14} aria-hidden="true" />} Save
              </Button>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
