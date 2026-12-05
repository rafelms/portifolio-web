// Cabeçalho padrão das seções: rótulo em mono + título + subtítulo opcional
export default function SectionHeading({ eyebrow, title, subtitle, align = 'center', size = 'lg', as: Tag = 'h2' }) {
  const centered = align === 'center';
  const titleSize = size === 'lg' ? 'text-3xl sm:text-4xl lg:text-5xl' : 'text-3xl sm:text-4xl';
  return (
    <div className={centered ? 'mx-auto max-w-2xl text-center' : ''}>
      {eyebrow && (
        <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-accent">{eyebrow}</p>
      )}
      <Tag className={`mt-3 font-bold tracking-tight text-text text-balance ${titleSize}`}>{title}</Tag>
      {subtitle && <p className="mt-4 text-base text-muted sm:text-lg text-balance">{subtitle}</p>}
    </div>
  );
}
