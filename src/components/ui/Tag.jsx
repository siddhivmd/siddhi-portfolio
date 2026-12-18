export function Tag({ children, accent = false }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1.5 text-xs leading-none font-medium transition-colors ${
        accent ? 'bg-accent-soft text-accent' : 'bg-surface-2 text-muted hover:text-fg'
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
