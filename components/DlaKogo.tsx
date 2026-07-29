import { content, Lang } from '@/lib/content';

export default function DlaKogo({ lang }: { lang: Lang }) {
  const t = content[lang].dlaKogo;

  return (
    <section className="section dla-kogo" id="dla-kogo">
      <div className="wrap">
        <div className="section__head">
          <span className="label">{t.eyebrow}</span>
          <h2 className="section__title">{t.title}</h2>
        </div>

        <div className="dla-kogo__grid">
          {t.tiles.map((tile, i) => (
            <div className="dk-tile" key={i}>
              <h3 className="dk-tile__title">{tile.title}</h3>
              <p className="dk-tile__desc">{tile.desc}</p>
            </div>
          ))}
        </div>

        <p className="dla-kogo__footer">{t.footer}</p>
      </div>
    </section>
  );
}
