import { BgVideo, R, Section } from './ui.jsx';
import { FLOW } from '../data/content.js';

export default function Architecture() {
  return (
    <Section id="architecture" variant="dark">
      <BgVideo id="23215" full />
      <div className="wrap">
        <R className="eyebrow">System architecture</R>
        <R as="h2" d={1}>From upload to answer in one API call</R>
        <div className="flow">
          {FLOW.map(([key, title, text], i) => (
            <R className="fb" d={i + 2} key={key}>
              <div className="card">
                <div className="k">{key}</div>
                <h3>{title}</h3>
                <p className="small" style={{ marginTop: '6px' }}>{text}</p>
              </div>
            </R>
          ))}
        </div>
        <R className="api" d={8}>
          <b>POST</b> /api/v1/predict/leaf   →   200 OK · 1.4 s{'\n'}
          {'{ "crop": '}<u>"Potato"</u>{', "disease": '}<u>"Early blight"</u>{', "confidence": '}<u>0.964</u>{',\n  "treatment": [...], "prevention": [...], "top3": [...] }'}
        </R>
      </div>
    </Section>
  );
}
