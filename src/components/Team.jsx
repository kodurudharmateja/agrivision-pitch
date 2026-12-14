import { BgVideo, R, Section } from './ui.jsx';
import { ROLES } from '../data/content.js';

export default function Team() {
  return (
    <Section id="team" variant="dark">
      <BgVideo id="4547" />
      <div className="wrap">
        <R className="eyebrow">The team</R>
        <R as="h2" d={1}>Four owners. Clear responsibilities.</R>
        <R as="p" className="lead" d={2}>
          We work like a product team: weekly sprints, GitHub pull requests and code reviews, so everyone understands the whole system.
        </R>
        <div className="g4" style={{ marginTop: '30px' }}>
          {ROLES.map(([code, title, duties, tools], i) => (
            <R className="card role" d={i + 3} key={code}>
              <div className="ic">{code}</div>
              <h3>{title}</h3>
              <ul>{duties.map((x) => <li key={x}>{x}</li>)}</ul>
              <div className="tags">{tools.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
            </R>
          ))}
        </div>
      </div>
    </Section>
  );
}
