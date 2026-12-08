import Link from 'next/link';
import { content, Lang } from '@/lib/content';
import { VlMark, VlWordmark } from '@/components/VlLogo';

export default function Footer({ lang }: { lang: Lang }) {
  const t = content[lang].footer;

  return (
    <footer className="footer">
      <div className="wrap footer__inner">
        <span className="footer__c">{t.copy}</span>
        <span className="footer__mark" aria-label="VL Code">
          <VlMark className="footer__vl" />
          <VlWordmark className="footer__name" />
        </span>
        <span className="footer__c">{t.loc}</span>
      </div>

      <div className="wrap footer__legal">
        <span className="footer__legal-line">{t.legal}</span>
        <a className="footer__legal-link" href={t.phoneHref}>{t.phone}</a>
        <Link className="footer__legal-link" href="/polityka-prywatnosci">{t.privacy}</Link>
      </div>
    </footer>
  );
}
