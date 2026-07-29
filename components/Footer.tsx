import Link from 'next/link';
import { content, Lang } from '@/lib/content';

export default function Footer({ lang }: { lang: Lang }) {
  const t = content[lang].stopka;

  return (
    <footer className="footer">
      <div className="wrap footer__inner">
        <div className="footer__col">
          <span className="logo__diamond footer__diamond"><span>TC</span></span>
          <span className="footer__company">{t.company}</span>
          <span className="footer__role">{t.role}</span>
        </div>

        <div className="footer__col">
          <span className="footer__legal-line">{t.nip} · {t.address}</span>
          <a className="footer__link" href={`mailto:${t.email}`}>{t.email}</a>
          <span className="footer__legal-line">{t.phone}</span>
        </div>

        <div className="footer__col footer__col--links">
          <a className="footer__link" href={t.githubUrl} target="_blank" rel="noopener noreferrer">{t.github}</a>
          <a className="footer__link" href={t.linkedinUrl} target="_blank" rel="noopener noreferrer">{t.linkedin}</a>
          <Link className="footer__link" href="/polityka-prywatnosci">{t.privacy}</Link>
        </div>
      </div>

      <div className="wrap footer__bottom">
        <span className="footer__copy">{t.copy}</span>
      </div>
    </footer>
  );
}
