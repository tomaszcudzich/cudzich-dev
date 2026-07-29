import { content, Lang } from '@/lib/content';

export default function Proces({ lang }: { lang: Lang }) {
  const t = content[lang].proces;

  return (
    <section className="section proces" id="proces">
      <div className="wrap">
        <div className="section__head">
          <h2 className="sr-only">{content[lang].nav.proces}</h2>
          <span className="label">{t.eyebrow}</span>
        </div>

        <ol className="proces__steps">
          {t.steps.map((step) => (
            <li className="proces__step" key={step.num}>
              <span className="proces__num" aria-hidden="true">{step.num}</span>
              <div className="proces__body">
                <h3 className="proces__title">{step.title}</h3>
                <p className="proces__desc">{step.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
