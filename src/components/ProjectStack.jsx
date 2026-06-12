// Loyiha kartasi va modalda ishlatiladigan texnologiya chiplari.
export default function ProjectStack({ items, className = '' }) {
  if (!items?.length) return null;

  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {items.map((tech) => (
        <span
          key={tech}
          className="rounded-lg border border-line bg-surface-2 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-muted transition-colors group-hover:border-accent/30 group-hover:bg-accent-soft group-hover:text-accent"
        >
          {tech}
        </span>
      ))}
    </div>
  );
}
