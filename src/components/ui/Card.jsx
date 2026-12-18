/** Bordered surface with the shared hover treatment. */
export function Card({ as: Component = 'div', className = '', children, ...props }) {
  return (
    <Component
      className={`rounded-3xl border border-line bg-surface shadow-soft transition-[border-color,transform,box-shadow] duration-300 hover:border-line-strong ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
