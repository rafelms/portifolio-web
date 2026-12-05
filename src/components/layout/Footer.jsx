import { Mail } from 'lucide-react';
import { SocialLinks, CONTACT_EMAIL_URL } from '../ui/social-links';
import { useI18n } from '../../lib/i18n-context';

const LINK_CLASS =
  'flex h-11 w-11 items-center justify-center rounded-full border border-line bg-surface text-muted transition-[color,border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-accent/40 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent [&_svg]:h-5 [&_svg]:w-5';

const Footer = () => {
  const { t } = useI18n();

  return (
    <footer id="contact" className="border-t border-line bg-surface">
      <section aria-labelledby="contact-title" className="container mx-auto max-w-4xl px-4 py-20 text-center sm:px-6">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-accent">{t.footer.eyebrow}</p>
        <h2 id="contact-title" className="mx-auto mt-3 max-w-3xl text-2xl font-bold tracking-tight text-text text-balance sm:text-4xl">
          {t.footer.title}
        </h2>
        <p className="mt-4 text-muted">{t.footer.subtitle}</p>

        <div className="mt-8 flex flex-col items-center justify-center gap-5 sm:flex-row">
          <a
            href={CONTACT_EMAIL_URL}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-7 py-3 font-semibold text-on-primary shadow-lift transition-colors duration-200 hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
          >
            <Mail size={18} aria-hidden="true" />
            {t.footer.emailCta}
          </a>
          <SocialLinks className="flex items-center gap-3" linkClassName={LINK_CLASS} />
        </div>
      </section>

      <div className="border-t border-line">
        <div className="container mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-center font-mono text-xs text-muted sm:flex-row sm:px-6 sm:text-left">
          <p>&copy; {new Date().getFullYear()} {t.footer.copyright}</p>
          <p>{t.footer.builtWith}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
