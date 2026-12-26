import { useI18n } from '@/lib/i18n-context';
import RowList from '@/components/ui/row-list';

const MultiAgent = () => {
  const { t } = useI18n();
  const m = t.multiAgent;

  return (
    <section id="multi-agent" className="page pt-20 md:pt-[120px]">
      <h2 className="title-section max-w-[14em]">{m.title}</h2>
      <p className="mt-4 max-w-[38em] text-[19px] text-muted">{m.description}</p>
      <RowList
        className="mt-10 bg-surface"
        titleClass="sm:w-[200px]"
        rows={m.roles.map(({ name, description }) => ({ title: name, text: description }))}
      />
    </section>
  );
};

export default MultiAgent;
