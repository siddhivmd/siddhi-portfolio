import { Download } from 'lucide-react';
import { ButtonLink } from '../ui/Button';
import { resume } from '../../data/site';
import { useResumeAvailable } from '../../hooks/useResumeAvailable';
import { useSiteSettings } from '../../context/SiteData';
import { trackEvent } from '../../lib/publicApi';

/**
 * Downloads the resume uploaded in /admin → Site (Supabase Storage) if there is one,
 * otherwise public/resume/<file>.pdf. Disabled if neither exists.
 */
export function ResumeButton({ variant = 'secondary', size = 'md', className = '' }) {
  const settings = useSiteSettings();
  const localAvailable = useResumeAvailable();

  const uploaded = settings?.resume_url;
  // Supabase Storage forces a file download (instead of opening a tab) with ?download=<name>.
  const href = uploaded
    ? `${uploaded}${uploaded.includes('?') ? '&' : '?'}download=${encodeURIComponent(resume.downloadName)}`
    : resume.file;
  const available = Boolean(uploaded) || localAvailable;

  return (
    <ButtonLink
      href={href}
      download={resume.downloadName}
      onClick={() => trackEvent('resume_download')}
      variant={variant}
      size={size}
      disabled={!available}
      disabledLabel="Resume coming soon"
      className={className}
    >
      <Download size={16} aria-hidden="true" />
      {available ? 'Download Resume' : 'Resume coming soon'}
    </ButtonLink>
  );
}
