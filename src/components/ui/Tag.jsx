export function Tag({ children, accent = false }) {
  return (
    <span
      className={`inline-flex items-center rounded-md border px-2.5 py-1 font-mono text-xs leading-none transition-colors ${
        accent
          ? 'border-accent-ring/60 bg-accent-soft text-accent'
          : 'border-line bg-surface-2 text-muted hover:border-line-strong hover:text-fg'
      }`}
    >
      {children}
    </span>
  );
}

export function TagList({ items, className = '' }) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`} aria-label="Technologies">
      {items.map((item) => (
        <li key={item}>
          <Tag>{item}</Tag>
        </li>
      ))}
    </ul>
  );
}
