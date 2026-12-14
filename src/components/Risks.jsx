import { Fragment } from 'react';
import { CheckList, R, Section } from './ui.jsx';
import { ADVANTAGES, RISKS } from '../data/content.js';

export default function Risks() {
  return (
    <Section id="risks">
      <div className="wrap split">
        <div>
          <R className="eyebrow">Advantages and risks</R>
          <R as="h2" d={1}>Strong value, with every risk planned for</R>
          <R className="adv" d={2}><CheckList items={ADVANTAGES} /></R>
        </div>
        <R className="rk" d={3}>
          <div className="h">Risk</div>
          <div className="h">Mitigation</div>
          {RISKS.map(([risk, fix]) => (
            <Fragment key={risk}><div>{risk}</div><div>{fix}</div></Fragment>
          ))}
        </R>
      </div>
    </Section>
  );
}
