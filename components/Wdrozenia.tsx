import { content, Lang } from '@/lib/content';
import { wdrozenia, t as tt } from '@/lib/wdrozenia';
import Screenshots from '@/components/Screenshots';

export default function Wdrozenia({ lang }: { lang: Lang }) {
  const c = content[lang].wdrozenia;

  return (
    <section className="section wdrozenia" id="wdrozenia">
      <div className="wrap">
        <div className="section__head">
          <span className="label">{c.eyebrow}</span>
          <h2 className="section__title">{c.title}</h2>
          <p className="wdrozenia__note">{c.note}</p>
        </div>

        <div className="wdr-list">
          {wdrozenia.map((w) => {
            const rozwiazanieLabel = w.wToku ? c.labelRozwiazanieToku : c.labelRozwiazanie;
            return (
              <article className="wdr" key={w.id} aria-label={`${tt(w.klient, lang)} · ${w.rok} · ${tt(w.status, lang)}`}>
                <div className="spec-bar">
                  <span className="spec-bar__cell"><span className="spec-bar__k">{c.labelKlient}:</span> {tt(w.klient, lang)}</span>
                  <span className="spec-bar__cell"><span className="spec-bar__k">{c.labelRok}:</span> {w.rok}</span>
                  <span className="spec-bar__cell"><span className="spec-bar__k">{c.labelStatus}:</span> {tt(w.status, lang)}</span>
                  {w.skala && (
                    <span className="spec-bar__cell"><span className="spec-bar__k">{c.labelSkala}:</span> {tt(w.skala, lang)}</span>
                  )}
                </div>

                <div className="wdr__body">
                  <div className="wdr__block">
                    <span className="wdr__label">{c.labelProblem}</span>
                    <p className="wdr__text">{tt(w.problem, lang)}</p>
                  </div>

                  <div className="wdr__block">
                    <span className="wdr__label">{rozwiazanieLabel}</span>
                    <p className="wdr__text">{tt(w.rozwiazanie, lang)}</p>
                  </div>

                  {w.efekt && (
                    <div className="wdr__block">
                      <span className="wdr__label">{c.labelEfekt}</span>
                      <p className="wdr__text">{tt(w.efekt, lang)}</p>
                    </div>
                  )}

                  <div className="wdr__block wdr__block--tech">
                    <span className="wdr__label">{c.labelTech}</span>
                    <ul className="wdr__tech">
                      {w.technologia.map((tech) => (
                        <li className="tech" key={tech}>{tech}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {w.screenshots && w.screenshots.length > 0 && (
                  <Screenshots
                    images={w.screenshots.map((s) => ({ src: s.src, alt: tt(s.alt, lang) }))}
                    label={c.labelScreens}
                    note={c.screensNote}
                    closeLabel={c.screensClose}
                    prevLabel={c.screensPrev}
                    nextLabel={c.screensNext}
                  />
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
