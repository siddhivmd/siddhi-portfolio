/** Bordered surface with the shared hover treatment. */
export function Card({ as: Component = 'div', className = '', children, ...props }) {
  return (
    <Component
      className={`rounded-2xl border border-line bg-surface transition-colors duration-300 hover:border-line-strong ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
