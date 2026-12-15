import { BgVideo, R, Section } from './ui.jsx';
import { SOIL_FLOW } from '../data/content.js';

export default function SoilAI() {
  return (
    <Section id="soil-ai" variant="dark">
      <BgVideo id="9767" full />
      <div className="wrap">
        <R className="eyebrow">How soil detection works</R>
        <R as="h2" d={1}>From a soil photo to a crop plan in five steps</R>
        <R as="p" className="lead" d={2}>
          A lightweight CNN trained on public soil image datasets and our own field photos, served through the same FastAPI back end as the disease model.
        </R>
        <div className="flow">
          {SOIL_FLOW.map(([key, title, text], i) => (
            <R className="fb" d={i + 3} key={key}>
              <div className="card">
                <div className="k">{i + 1} · {key}</div>
                <h3>{title}</h3>
                <p className="small" style={{ marginTop: '6px' }}>{text}</p>
              </div>
            </R>
          ))}
        </div>
        <R className="api" d={9}>
          <b>POST</b> /api/v1/predict/soil   →   200 OK · 0.9 s{'\n'}
          {'{ "soil": '}<u>"Black"</u>{', "confidence": '}<u>0.912</u>{', "top3": [["Black", 0.912], ["Clay", 0.056], ["Alluvial", 0.019]],\n  "crops": '}<u>["Cotton", "Soybean", "Jowar"]</u>{', "care": [...] }'}
        </R>
      </div>
    </Section>
  );
}