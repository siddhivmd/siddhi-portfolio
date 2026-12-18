const base =
  'inline-flex items-center justify-center gap-2 rounded-full text-sm font-medium transition-all duration-200 select-none whitespace-nowrap active:scale-[0.98]';

const variants = {
  primary: 'bg-fg text-bg shadow-soft hover:-translate-y-0.5 hover:bg-accent',
  secondary:
    'border border-line-strong bg-surface/80 text-fg backdrop-blur hover:-translate-y-0.5 hover:border-accent-ring hover:text-accent',
  ghost: 'text-muted hover:text-fg hover:bg-surface-2',
};

const sizes = {
  sm: 'h-9 px-4',
  md: 'h-12 px-6',
};

const disabledStyle =
  'border border-dashed border-line-strong text-subtle cursor-not-allowed';

/**
 * Anchor styled as a button. With `disabled`, renders a non-interactive
 * span instead, so a missing URL never becomes a broken link.
 */
export function ButtonLink({
  href,
  variant = 'primary',
  size = 'md',
  disabled = false,
  disabledLabel,
  className = '',
  children,
  ...props
}) {
  if (disabled) {
    return (
      <span
        role="link"
        aria-disabled="true"
        title={disabledLabel}
        className={`${base} ${sizes[size]} ${disabledStyle} ${className}`}
      >
        {children}
      </span>
    );
  }

  return (
    <a href={href} className={`${base} ${sizes[size]} ${variants[variant]} ${className}`} {...props}>
      {children}
    </a>
  );
}

export function Button({ variant = 'primary', size = 'md', className = '', children, ...props }) {
  return (
    <button className={`${base} ${sizes[size]} ${variants[variant]} cursor-pointer disabled:opacity-60 ${className}`} {...props}>
      {children}
    </button>
  );
}
