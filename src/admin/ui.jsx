// Small shared pieces for the admin panels.

export const inputClass =
  'w-full rounded-lg border border-line bg-bg px-3.5 py-2.5 text-sm text-fg placeholder:text-subtle focus:border-accent-ring focus:outline-none focus:ring-2 focus:ring-accent-soft';

export function ErrorNote({ children }) {
  if (!children) return null;
  return (
    <p role="alert" className="rounded-lg border border-red-500/30 bg-red-500/5 px-3.5 py-3 text-sm text-red-600 dark:text-red-400">
      {children}
    </p>
  );
}

export function SuccessNote({ children }) {
  if (!children) return null;
  return (
    <p role="status" className="rounded-lg border border-emerald-500/30 bg-emerald-500/5 px-3.5 py-3 text-sm text-emerald-700 dark:text-emerald-300">
      {children}
    </p>
  );
}

export function PanelHeader({ title, description, actions }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h1>
        {description && <p className="mt-1 text-sm text-muted">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

export const dateTimeFormat = new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' });
