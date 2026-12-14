import { BgVideo, R, Section } from './ui.jsx';
import { HERO_KPIS } from '../data/content.js';

export default function Hero() {
  return (
    <Section id="overview" variant="dark hero">
      <BgVideo id="35854" />
      <div className="wrap">
        <R className="eyebrow">Mini project proposal · AI-Based Professional Python</R>
        <R as="h1" d={1}>AgriVision AI</R>
        <R as="p" className="sub" d={2}>Crop disease and soil intelligence, from a single photo.</R>
        <R as="p" className="lead" d={3}>
          A full-stack web platform: upload a leaf or soil photo and get the diagnosis, treatment plan and best-fit crops in seconds.
        </R>
        <R className="row" d={4}>
          <a className="btn" href="#problem">Start presentation</a>
          <a className="btn ghost" href="#product">See the product</a>
        </R>
        <R className="kpis" d={5}>
          {HERO_KPIS.map(([value, label]) => (
            <div key={label}><b>{value}</b><span>{label}</span></div>
          ))}
        </R>
      </div>
    </Section>
  );
}
