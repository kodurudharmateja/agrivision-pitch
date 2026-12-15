import { Mark } from './ui.jsx';
import { SECTIONS } from '../data/content.js';

export default function Header({ current, solid }) {
  return (
    <>
      <div className="prog" style={{ width: ((current + 1) / SECTIONS.length) * 100 + '%' }} />
      <header className={'top' + (solid ? ' solid' : '')}>
        <div className="brand"><Mark />AgriVision AI</div>
        <nav className="navl" aria-label="Sections">
            {SECTIONS.map(([id, label, parent], i) =>
            i === 0 || parent ? null : (
              <a key={id} href={'#' + id} className={current === i || SECTIONS[current]?.[2] === id ? 'on' : ''}>{label}</a>
            )
          )}
        </nav>
      </header>
    </>
  );
}
