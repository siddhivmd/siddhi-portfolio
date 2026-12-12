import { useEffect, useRef, useState } from 'react';
import { ExternalLink, FileText, Loader2, Undo2, Upload } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { resume } from '../data/site';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { ErrorNote, PanelHeader, SuccessNote, dateTimeFormat, inputClass } from './ui';

const BUCKET = 'resume';
const MAX_BYTES = 5 * 1024 * 1024;

function Toggle({ checked, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border transition-colors ${
        checked ? 'border-emerald-500 bg-emerald-500' : 'border-line-strong bg-surface-2'
      }`}
    >
      <span className={`absolute top-0.5 h-4.5 w-4.5 rounded-full bg-white shadow transition-transform ${checked ? 'translate-x-5.5' : 'translate-x-0.5'}`} />
    </button>
  );
}

export function SitePanel() {
  const [settings, setSettings] = useState(null);
  const [form, setForm] = useState({ open_to_work: false, open_to_work_text: '' });
  const [status, setStatus] = useState({ error: '', ok: '' });
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef(null);

  const load = async () => {
    const { data, error } = await supabase.from('site_settings').select('*').eq('id', 1).maybeSingle();
    if (error || !data) {
      setStatus({ error: `Could not load settings${error ? `: ${error.message}` : ''}. Have you run supabase/002_admin_features.sql?`, ok: '' });
      return;
    }
    setSettings(data);
    setForm({ open_to_work: data.open_to_work, open_to_work_text: data.open_to_work_text });
  };

  useEffect(() => {
    load();
  }, []);

  const update = async (changes, okMessage) => {
    const { data, error } = await supabase
      .from('site_settings')
      .update({ ...changes, updated_at: new Date().toISOString() })
      .eq('id', 1)
      .select()
      .single();
    if (error) {
      setStatus({ error: `Could not save: ${error.message}`, ok: '' });
      return false;
    }
    setSettings(data);
    setStatus({ error: '', ok: okMessage });
    return true;
  };

  const saveAvailability = async (e) => {
    e.preventDefault();
    const text = form.open_to_work_text.trim();
    if (!text) return setStatus({ error: 'Please enter the badge text.', ok: '' });
    setSaving(true);
    await update({ open_to_work: form.open_to_work, open_to_work_text: text }, 'Saved. Visitors see the change on their next page load.');
    setSaving(false);
  };

  const uploadResume = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (file.type !== 'application/pdf') return setStatus({ error: 'Please choose a PDF file.', ok: '' });
    if (file.size > MAX_BYTES) return setStatus({ error: 'That PDF is larger than 5 MB.', ok: '' });

    setUploading(true);
    setStatus({ error: '', ok: '' });
    const { error: uploadError } = await supabase.storage
      .from(BUCKET)
      .upload(resume.downloadName, file, { upsert: true, contentType: 'application/pdf', cacheControl: '300' });
    if (uploadError) {
      setStatus({ error: `Upload failed: ${uploadError.message}`, ok: '' });
    } else {
      const { data } = supabase.storage.from(BUCKET).getPublicUrl(resume.downloadName);
      // ?v= makes browsers and CDNs fetch the new file instead of a cached old one.
      await update(
        { resume_url: `${data.publicUrl}?v=${Date.now()}`, resume_updated_at: new Date().toISOString() },
        `Uploaded "${file.name}". The Download Resume buttons now serve this file.`,
      );
    }
    setUploading(false);
  };

  const revertResume = () =>
    update({ resume_url: null, resume_updated_at: null }, 'The site now serves the PDF bundled with the code (public/resume).');

  return (
    <div>
      <PanelHeader title="Site" description="Changes here go live immediately, no redeploy needed." />
      <div className="mt-8 space-y-6">
        <ErrorNote>{status.error}</ErrorNote>
        <SuccessNote>{status.ok}</SuccessNote>

        {!settings ? (
          !status.error && <p className="flex items-center gap-2 text-sm text-muted"><Loader2 size={16} className="animate-spin" aria-hidden="true" /> Loading…</p>
        ) : (
          <>
            <Card as="form" onSubmit={saveAvailability} className="p-6">
              <div className="flex items-start justify-between gap-6">
                <div>
                  <h2 className="font-medium text-fg">"Open to work" badge</h2>
                  <p className="mt-1 text-sm text-muted">Shows a green badge at the top of your homepage.</p>
                </div>
                <Toggle label="Show open to work badge" checked={form.open_to_work} onChange={(v) => setForm((f) => ({ ...f, open_to_work: v }))} />
              </div>
              <label htmlFor="otw-text" className="mt-5 mb-1.5 block text-sm font-medium">Badge text</label>
              <input id="otw-text" maxLength={80} value={form.open_to_work_text} onChange={(e) => setForm((f) => ({ ...f, open_to_work_text: e.target.value }))} className={inputClass} placeholder="Open to new opportunities" />
              <div className="mt-5 flex justify-end">
                <Button type="submit" size="sm" disabled={saving}>
                  {saving && <Loader2 size={14} className="animate-spin" aria-hidden="true" />} Save
                </Button>
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="font-medium text-fg">Resume</h2>
              <p className="mt-1 text-sm text-muted">Upload a new PDF (max 5 MB). It replaces the file behind every Download Resume button.</p>

              <div className="mt-5 flex flex-wrap items-center gap-3 rounded-lg border border-line bg-surface-2 px-4 py-3 text-sm">
                <FileText size={16} className="text-accent" aria-hidden="true" />
                {settings.resume_url ? (
                  <>
                    <span className="text-fg">Uploaded resume</span>
                    <span className="text-subtle">· {dateTimeFormat.format(new Date(settings.resume_updated_at))}</span>
                    <a href={settings.resume_url} target="_blank" rel="noopener noreferrer" className="ml-auto inline-flex items-center gap-1 text-accent hover:underline">
                      View <ExternalLink size={13} aria-hidden="true" />
                    </a>
                  </>
                ) : (
                  <span className="text-muted">Using the PDF bundled with the code ({resume.file})</span>
                )}
              </div>

              <input ref={fileRef} type="file" accept="application/pdf" className="hidden" onChange={uploadResume} />
              <div className="mt-5 flex flex-wrap justify-end gap-2">
                {settings.resume_url && (
                  <Button variant="ghost" size="sm" onClick={revertResume}>
                    <Undo2 size={14} aria-hidden="true" /> Use bundled PDF
                  </Button>
                )}
                <Button size="sm" onClick={() => fileRef.current?.click()} disabled={uploading}>
                  {uploading ? <Loader2 size={14} className="animate-spin" aria-hidden="true" /> : <Upload size={14} aria-hidden="true" />}
                  {uploading ? 'Uploading…' : 'Upload new PDF'}
                </Button>
              </div>
            </Card>
          </>
        )}
      </div>
    </div>
  );
}
