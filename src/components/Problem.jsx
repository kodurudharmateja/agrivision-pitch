import { R, Section, Vid } from './ui.jsx';
import { PAIN_POINTS } from '../data/content.js';

export default function Problem() {
  return (
    <Section id="problem">
      <div className="wrap split">
        <div>
          <R className="eyebrow">The problem</R>
          <R as="h2" d={1}>Farmers lose crops to diseases they can't identify in time</R>
          <R className="g2" d={2} style={{ marginTop: '30px' }}>
            <div className="card stat">
              <b>40<em>%</em></b>
              <p className="small" style={{ marginTop: '8px' }}>of global crop production is lost to pests and diseases every year</p>
            </div>
            <div className="card stat">
              <b><em>$</em>220B</b>
              <p className="small" style={{ marginTop: '8px' }}>lost by the global economy to plant diseases every year</p>
            </div>
          </R>
          <R as="p" className="small" d={3} style={{ marginTop: '10px' }}>
            Source: FAO, Food and Agriculture Organization of the United Nations
          </R>
          <R className="pain" d={4}>
            {PAIN_POINTS.map(([title, text], i) => (
              <div key={title}><i>{i + 1}</i><span><b>{title}</b> {text}</span></div>
            ))}
          </R>
        </div>
        <R className="media" d={2} style={{ height: 'min(68vh, 560px)' }}>
          <Vid id="45379" alt="A farmer's hand moving through a wheat field" />
          <span className="cap">Every season, decisions are made on guesswork</span>
        </R>
      </div>
    </Section>
  );
}
