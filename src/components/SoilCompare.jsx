import { useState } from 'react';
import { R, Section } from './ui.jsx';
import { SOILS, SOIL_PROPS } from '../data/content.js';

// Interactive bar chart: pick a property, compare all six soil types.
export default function SoilCompare() {
  const [index, setIndex] = useState(0);
  const [prop, text, values] = SOIL_PROPS[index];
  return (
    <Section id="soil-compare" variant="alt">
      <div className="wrap split">
        <div>
          <R className="eyebrow">Soil properties</R>
          <R as="h2" d={1}>Why each soil needs a different crop and care plan</R>
          <R as="p" className="lead" d={2}>
            Our knowledge base stores how every soil type behaves. Pick a property to compare all six:
          </R>
          <R className="ptabs" d={3}>
            {SOIL_PROPS.map(([p], j) => (
              <button key={p} className={'tab' + (j === index ? ' on' : '')} aria-pressed={j === index} onClick={() => setIndex(j)}>{p}</button>
            ))}
          </R>
          <R as="p" className="small" d={4} style={{ marginTop: '16px', maxWidth: '52ch' }}>
            <b style={{ color: 'var(--ink)' }}>{prop}:</b> {text}
          </R>
        </div>
        <R className="card sbars" d={3}>
          {SOILS.map(([name, color], j) => (
            <div className="sbar" key={name}>
              <span className="nm"><i style={{ background: color }} />{name}</span>
              <div className="trk"><span style={{ width: values[j] * 20 + '%', background: color }} /></div>
              <b>{values[j]}/5</b>
            </div>
          ))}
          <p className="small" style={{ marginTop: '14px' }}>Relative rating, 1 = low, 5 = high. Simplified from standard soil science references.</p>
        </R>
      </div>
    </Section>
  );
}