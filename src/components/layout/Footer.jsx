import { ContactLinks } from '@/components/ui/social-links';
import { useI18n } from '@/lib/i18n-context';

const Footer = () => {
  const { t } = useI18n();

  return (
    <footer>
      <section id="contact" aria-labelledby="contact-title" className="page py-20 text-center md:py-28">
        <h2 id="contact-title" className="title-section">
          {t.footer.title}
        </h2>
        <p className="mb-7 mt-4 text-muted">{t.footer.subtitle}</p>
        <ContactLinks emailLabel={t.footer.emailCta} />
      </section>

      {/* No celular sobra espaço para a barra de navegação flutuante */}
      <p className="bg-surface px-6 pb-28 pt-6 text-center text-[13px] text-muted md:pb-6">
        &copy; {new Date().getFullYear()} {t.footer.copyright}
      </p>
    </footer>
  );
};

export default Footer;
