import { R, Section, Vid } from './ui.jsx';
import { STEPS } from '../data/content.js';

export default function Solution() {
  return (
    <Section id="solution" variant="alt">
      <div className="wrap">
        <R className="eyebrow">Our solution</R>
        <R as="h2" d={1}>One photo. A clear answer. A plan to act on.</R>
        <R as="p" className="lead" d={2}>AgriVision AI hides the complexity. The farmer takes a photo; the platform does the rest.</R>
        <div className="g3" style={{ marginTop: '34px' }}>
          {STEPS.map(([video, title, text], i) => (
            <R className="step" d={i + 3} key={title}>
              <div className="media"><Vid id={video} alt={title} /></div>
              <div className="n">Step {i + 1}</div>
              <h3>{title}</h3>
              <p className="small" style={{ marginTop: '6px' }}>{text}</p>
            </R>
          ))}
        </div>
      </div>
    </Section>
  );
}
