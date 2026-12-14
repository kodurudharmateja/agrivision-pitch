import { R, Section, Vid } from './ui.jsx';
import { FUTURE } from '../data/content.js';

export default function Future() {
  return (
    <Section id="future" variant="alt">
      <div className="wrap">
        <R className="eyebrow">What's next</R>
        <R as="h2" d={1}>Built to grow beyond the classroom</R>
        <div className="g3 fut" style={{ marginTop: '30px' }}>
          {FUTURE.map(([video, title, text], i) => (
            <R d={i + 2} key={title}>
              <div className="media"><Vid id={video} alt={title} /></div>
              <h3>{title}</h3>
              <p className="small" style={{ marginTop: '6px' }}>{text}</p>
            </R>
          ))}
        </div>
      </div>
    </Section>
  );
}
