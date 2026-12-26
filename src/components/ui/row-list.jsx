/** Lista de linhas "título + texto" dentro de uma caixa arredondada. */
export default function RowList({ rows, className = '', titleClass = 'sm:w-[140px]' }) {
  return (
    <dl className={`divide-y divide-line/70 rounded-[28px] px-6 py-2 sm:px-7 ${className}`}>
      {rows.map(({ title, text }) => (
        <div key={title} className="flex flex-col gap-x-6 gap-y-1 py-[18px] sm:flex-row">
          <dt className={`shrink-0 font-semibold ${titleClass}`}>{title}</dt>
          <dd className="min-w-0 text-muted">{text}</dd>
        </div>
      ))}
    </dl>
  );
}
