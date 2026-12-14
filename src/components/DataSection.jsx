import { MEDIA, R, Section } from './ui.jsx';
import { LEAVES } from '../data/content.js';

export default function DataSection() {
  return (
    <Section id="data" variant="alt">
      <div className="wrap split">
        <div>
          <R className="eyebrow">Data foundation</R>
          <R as="h2" d={1}>Trained on 54,305 real, expert-labelled leaf images</R>
          <R as="p" className="lead" d={2}>
            We use PlantVillage, the industry benchmark for plant disease AI, plus public soil image datasets extended with our own field photos.
          </R>
          <R className="g3" d={3} style={{ marginTop: '28px' }}>
            <div className="card"><div className="big">14</div><p className="small">crops</p></div>
            <div className="card"><div className="big">38</div><p className="small">disease and healthy classes</p></div>
            <div className="card"><div className="big">6</div><p className="small">soil types</p></div>
          </R>
          <R as="p" className="small" d={4} style={{ marginTop: '14px' }}>Images shown are real samples from the PlantVillage dataset.</R>
        </div>
        <R className="gal" d={2}>
          {LEAVES.map(([file, crop, label]) => (
            <figure key={file}>
              <img src={`${MEDIA}leaf-${file}.jpg`} alt={`${crop} leaf, ${label}`} loading="lazy" />
              <figcaption>{crop} · <b className={label === 'Healthy' ? 'ok' : ''}>{label}</b></figcaption>
            </figure>
          ))}
        </R>
      </div>
    </Section>
  );
}
