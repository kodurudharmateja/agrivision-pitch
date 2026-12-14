import { useState } from 'react';
import { BgVideo, R, Section } from './ui.jsx';
import { SOILS } from '../data/content.js';

export default function Soil() {
  const [index, setIndex] = useState(1);
  const [name, color, text, crops] = SOILS[index];
  return (
    <Section id="soil" variant="dark">
      <BgVideo id="38427" />
      <div className="wrap split">
        <div>
          <R className="eyebrow">Soil intelligence</R>
          <R as="h2" d={1}>Know the soil. Grow the right crop.</R>
          <R as="p" className="lead" d={2}>
            The soil model identifies the soil type from a photo. Our knowledge base then recommends crops and care. Pick a soil type:
          </R>
          <R className="chips" d={3}>
            {SOILS.map(([n, c], j) => (
              <button key={n} className={'chip' + (j === index ? ' on' : '')} aria-pressed={j === index} onClick={() => setIndex(j)}>
                <i style={{ background: c }} />{n}
              </button>
            ))}
          </R>
        </div>
        <R className="card" d={3}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            <span style={{ width: 48, height: 48, borderRadius: 12, background: color, border: '2px solid rgba(255,255,255,.4)', flex: 'none' }} />
            <div>
              <h3 style={{ fontSize: '24px' }}>{name} soil</h3>
              <p className="small">{text}</p>
            </div>
          </div>
          <p className="small" style={{ marginTop: '20px', fontWeight: 600, color: '#fff' }}>Recommended crops</p>
          <div className="crops">{crops.map((c) => <span key={name + c}>{c}</span>)}</div>
        </R>
      </div>
    </Section>
  );
}
