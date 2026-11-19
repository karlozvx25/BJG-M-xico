import { Arrow, Eyebrow } from './ui';
import { articles } from '../content';

export function Thinking({ onArticle }: { onArticle: (index: number) => void }) {
  return (
    <section id="pensamiento" className="section light thinking">
      <div className="section-top">
        <Eyebrow>10 / PENSAMIENTO BJG</Eyebrow>
        <span className="section-note">IDEAS PARA DECIDIR CON PERSPECTIVA.</span>
      </div>
      <h2 className="reveal">El criterio también<br />se <em>comparte.</em></h2>
      <div className="articles">
        {articles.map((a, i) => (
          <button className="article reveal" key={a.title} onClick={() => onArticle(i)}>
            <span className="article-index">0{i + 1}</span>
            <div>
              <Eyebrow>{a.category} · PROPUESTA EDITORIAL</Eyebrow>
              <h3>{a.title}</h3>
              <p>{a.lead}</p>
            </div>
            <Arrow />
          </button>
        ))}
      </div>
    </section>
  );
}
