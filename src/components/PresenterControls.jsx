import { NOTES, SECTIONS } from '../data/content.js';

// Bottom-left controls plus the speaker notes panel (toggle with N).
export default function PresenterControls({ current, go, notesOpen, toggleNotes, toggleFullscreen }) {
  const [id, label] = SECTIONS[current];
  return (
    <>
      {notesOpen && (
        <div id="notes" role="region" aria-live="polite">
          <h4>Speaker notes · {label}</h4>
          <p>{NOTES[id]}</p>
        </div>
      )}
      <div className="hud">
        <button aria-label="Previous section" onClick={() => go(current - 1)}>↑</button>
        <button aria-label="Next section" onClick={() => go(current + 1)}>↓</button>
        <span>{current + 1} / {SECTIONS.length}</span>
        <button aria-pressed={notesOpen} onClick={toggleNotes}>Notes</button>
        <button onClick={toggleFullscreen}>Full screen</button>
      </div>
    </>
  );
}
