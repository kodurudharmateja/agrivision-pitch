import { useEffect, useState } from 'react';
import { CheckList, MEDIA, R, Section } from './ui.jsx';
import { DEMO, PRODUCT_FEATURES } from '../data/content.js';

// Interactive mock-up of the planned app with two modes: leaf diagnosis and soil analysis.
export default function Product() {
  const [mode, setMode] = useState('leaf');
  const [animate, setAnimate] = useState(false);
  const d = DEMO[mode];

  // Restart the confidence-bar animation whenever the tab changes
  useEffect(() => {
    setAnimate(false);
    const t = setTimeout(() => setAnimate(true), 60);
    return () => clearTimeout(t);
  }, [mode]);

  return (
    <Section id="product">
      <div className="wrap split">
        <div>
          <R className="eyebrow">The product</R>
          <R as="h2" d={1}>A clean web app anyone can use</R>
          <R as="p" className="lead" d={2}>Built in React with a Python API behind it. Two modes, one simple flow, results in under two seconds.</R>
          <R className="adv" d={3}><CheckList items={PRODUCT_FEATURES} /></R>
          <R as="p" className="small" d={4} style={{ marginTop: '18px' }}>
            Interactive preview of the planned interface. Try both tabs. Values are an example.
          </R>
        </div>
        <R d={2}>
          <div className="app">
            <div className="bar"><i /><i /><i /><span className="url">app.agrivision.ai/scan</span></div>
            <div className="nav">
              <strong>AgriVision AI</strong>
              <button className={'tab' + (mode === 'leaf' ? ' on' : '')} onClick={() => setMode('leaf')}>Leaf diagnosis</button>
              <button className={'tab' + (mode === 'soil' ? ' on' : '')} onClick={() => setMode('soil')}>Soil analysis</button>
            </div>
            <div className="pane" key={mode}>
              <div className="shot">
                <img src={MEDIA + d.img} alt={d.alt} />
                <div className="scanl" />
              </div>
              <div className="res">
                <span className={'pill' + (d.ok ? ' ok' : '')}>{d.pill}</span>
                <h3>{d.title}</h3>
                <p className="small">{d.sub}</p>
                {d.conf.map(([label, pct]) => (
                  <div className="cf" key={label}>
                    {label} · {pct}%
                    <div><span style={{ width: animate ? pct + '%' : 0 }} /></div>
                  </div>
                ))}
                <h4>{d.a[0]}</h4>
                <ul>{d.a[1].map((x) => <li key={x}>{x}</li>)}</ul>
                <h4>{d.b[0]}</h4>
                <ul>{d.b[1].map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            </div>
          </div>
        </R>
      </div>
    </Section>
  );
}
