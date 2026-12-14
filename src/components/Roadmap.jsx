import { R, Section } from './ui.jsx';
import { MILESTONES, PLAN } from '../data/content.js';

const WEEKS = [1, 2, 3, 4, 5, 6, 7, 8];

export default function Roadmap() {
  return (
    <Section id="roadmap" variant="alt">
      <div className="wrap">
        <R className="eyebrow">Delivery roadmap</R>
        <R as="h2" d={1}>Eight weeks to a deployed product</R>
        <R className="card" d={2} style={{ marginTop: '28px' }}>
          <div className="gr" style={{ marginBottom: '8px' }}>
            <span />
            <div className="wk">{WEEKS.map((w) => <span key={w}>W{w}</span>)}</div>
          </div>
          <div className="gantt">
            {PLAN.map(([task, start, end, color], i) => (
              <div className="gr" key={task}>
                <span>{task}</span>
                <div className="lane">
                  <span style={{ gridColumn: `${start}/${end + 1}`, background: color, transitionDelay: `${300 + i * 110}ms` }} />
                </div>
              </div>
            ))}
          </div>
        </R>
        <R className="g3" d={3} style={{ marginTop: '16px' }}>
          {MILESTONES.map(([title, text]) => (
            <div className="card" key={title}><h3>{title}</h3><p className="small">{text}</p></div>
          ))}
        </R>
      </div>
    </Section>
  );
}
