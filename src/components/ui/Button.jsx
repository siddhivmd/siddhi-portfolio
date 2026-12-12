const base =
  'inline-flex items-center justify-center gap-2 rounded-lg text-sm font-medium transition-all duration-200 select-none whitespace-nowrap';

const variants = {
  primary:
    'bg-fg text-bg hover:opacity-90 shadow-[0_1px_0_0_rgb(255_255_255/0.1)_inset]',
  secondary:
    'border border-line-strong bg-surface text-fg hover:border-accent-ring hover:bg-surface-2',
  ghost: 'text-muted hover:text-fg hover:bg-surface-2',
};

const sizes = {
  sm: 'h-9 px-3.5',
  md: 'h-11 px-5',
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
