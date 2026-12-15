import { Fragment } from 'react';
import { CheckList, R, Section, Vid } from './ui.jsx';
import { LAB_VS_APP, SOIL_PHOTO_TIPS } from '../data/content.js';

export default function SoilField() {
  return (
    <Section id="soil-field">
      <div className="wrap split">
        <div>
          <R className="eyebrow">Soil in the field</R>
          <R as="h2" d={1}>A fast first answer, not a replacement for the lab</R>
          <R as="p" className="lead" d={2}>
            AgriVision gives the farmer a decision today. When exact nutrient values matter, the app suggests a lab test.
          </R>
          <R className="cmp" d={3}>
            <div className="h" />
            <div className="h">Lab soil test</div>
            <div className="h acc">AgriVision AI</div>
            {LAB_VS_APP.map(([k, lab, app]) => (
              <Fragment key={k}><div className="k">{k}</div><div>{lab}</div><div className="acc">{app}</div></Fragment>
            ))}
          </R>
        </div>
        <R className="card" d={2} style={{ padding: 0, overflow: 'hidden' }}>
          <div className="media" style={{ aspectRatio: '16/9', borderRadius: 0, boxShadow: 'none' }}>
            <Vid id="47080" alt="Farmer planting seeds in prepared soil" />
          </div>
          <div style={{ padding: '20px 22px' }}>
            <h3>How the app guides a good soil photo</h3>
            <div className="adv" style={{ marginTop: '12px' }}><CheckList items={SOIL_PHOTO_TIPS} /></div>
          </div>
        </R>
      </div>
    </Section>
  );
}