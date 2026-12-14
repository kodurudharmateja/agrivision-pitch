// Small shared building blocks used by every section.

export const MEDIA = '/media/';

// Video that only downloads and plays when it scrolls into view (see usePresentation).
export function Vid({ id, alt }) {
  return (
    <video
      muted
      loop
      playsInline
      preload="none"
      poster={`${MEDIA}v${id}.jpg`}
      data-src={`${MEDIA}v${id}.mp4`}
      aria-label={alt}
    />
  );
}

// Full-bleed background video with a dark overlay for readable text.
export function BgVideo({ id, full }) {
  return (
    <div className={'bgv' + (full ? ' full' : '')} aria-hidden="true">
      <Vid id={id} />
    </div>
  );
}

// Reveal wrapper: fades and slides its children in when the section is on screen.
export function R({ d = 0, as: Tag = 'div', className = '', style, children }) {
  return (
    <Tag className={'rv ' + className} style={{ '--d': d, ...style }}>
      {children}
    </Tag>
  );
}

export function Section({ id, variant = '', children }) {
  return (
    <section className={'s ' + variant} id={id}>
      {children}
    </section>
  );
}

export function Mark() {
  return (
    <span className="mark">
      <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round">
        <path d="M5 19c0-9 6-15 15-15 0 9-6 15-15 15Z" />
        <path d="M5 19 14 10" />
      </svg>
    </span>
  );
}

export function Tick() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="#1f7a5c" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="m5 12 5 5 9-10" />
    </svg>
  );
}

export function CheckList({ items }) {
  return items.map((t) => (
    <div key={t}>
      <Tick />
      <span>{t}</span>
    </div>
  ));
}
