import { R, Section, Vid } from './ui.jsx';
import { SOIL_PAIN } from '../data/content.js';

export default function SoilWhy() {
  return (
    <Section id="soil-why">
      <div className="wrap split">
        <div>
          <R className="eyebrow">Soil intelligence · why it matters</R>
          <R as="h2" d={1}>Every crop decision starts with the soil</R>
          <R className="g2" d={2} style={{ marginTop: '30px' }}>
            <div className="card stat">
              <b>95<em>%</em></b>
              <p className="small" style={{ marginTop: '8px' }}>of the food we eat is produced directly or indirectly on soil</p>
            </div>
            <div className="card stat">
              <b>33<em>%</em></b>
              <p className="small" style={{ marginTop: '8px' }}>of the world's soils are already moderately to highly degraded</p>
            </div>
          </R>
          <R as="p" className="small" d={3} style={{ marginTop: '10px' }}>
            Source: FAO, Status of the World's Soil Resources
          </R>
          <R className="pain" d={4}>
            {SOIL_PAIN.map(([title, text], i) => (
              <div key={title}><i>{i + 1}</i><span><b>{title}</b> {text}</span></div>
            ))}
          </R>
        </div>
        <R className="media" d={2} style={{ height: 'min(68vh, 560px)' }}>
          <Vid id="9692" alt="Dry, cracked farm soil" />
          <span className="cap">Wrong crop on the wrong soil wastes a whole season</span>
        </R>
      </div>
    </Section>
  );
}