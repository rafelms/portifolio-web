import { Link } from 'react-router-dom';
import { ContactLinks } from '@/components/ui/social-links';
import { useI18n } from '@/lib/i18n-context';

export default function NotFound() {
  const { t } = useI18n();

  return (
    <main className="page flex min-h-[calc(100dvh-3.5rem)] flex-col items-center justify-center py-20 text-center">
      <p className="text-[19px] font-medium text-muted">404</p>
      <h1 className="title-section mt-2">{t.notFound.title}</h1>
      <p className="mt-4 max-w-[34em] text-balance text-muted">{t.notFound.description}</p>
      <Link to="/" className="button-secondary mb-14 mt-7">
        {t.notFound.goHome}
      </Link>
      <p className="mb-4 text-muted">{t.notFound.contact}</p>
      <ContactLinks emailLabel={t.footer.emailCta} />
    </main>
  );
}
