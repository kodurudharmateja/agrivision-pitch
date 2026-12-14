import { BgVideo, R, Section } from './ui.jsx';

export default function Close() {
  return (
    <Section id="close" variant="dark close">
      <BgVideo id="12996" full />
      <div className="wrap" style={{ textAlign: 'center' }}>
        <R className="eyebrow">AgriVision AI</R>
        <R as="h2" d={1}>Thank you</R>
        <R as="p" className="lead" d={2} style={{ margin: '18px auto 0' }}>
          A real problem, a modern full-stack solution, and a team ready to build it. We'd love your questions.
        </R>
      </div>
    </Section>
  );
}
