import { R, Section } from './ui.jsx';
import { STACK } from '../data/content.js';

export default function TechStack() {
  return (
    <Section id="stack">
      <div className="wrap">
        <R className="eyebrow">Technology stack</R>
        <R as="h2" d={1}>Built with the tools real product teams use</R>
        <R as="p" className="lead" d={2}>A modern full-stack setup: React on the front, Python on the back, TensorFlow for the AI, deployed to the cloud.</R>
        <div className="stack" style={{ marginTop: '28px' }}>
          {STACK.map(([layer, role, tools], i) => (
            <R className="card layer" d={i + 3} key={layer}>
              <h3>{layer}<small>{role}</small></h3>
              <div className="tags">
                {tools.map(([tool, c]) => (
                  <span className="tag" key={tool}><i style={{ background: c }} />{tool}</span>
                ))}
              </div>
            </R>
          ))}
        </div>
      </div>
    </Section>
  );
}
