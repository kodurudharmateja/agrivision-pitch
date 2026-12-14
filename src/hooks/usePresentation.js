import { useCallback, useEffect, useRef, useState } from 'react';

// Handles everything that makes the page behave like a slide deck:
// - tracks which section is on screen
// - reveals sections and plays/pauses videos as they enter/leave the viewport
// - keyboard shortcuts: arrows / Space / PageUp / PageDown / Home / End, N = notes, F = full screen
export default function usePresentation() {
  const [current, setCurrent] = useState(0);
  const [notesOpen, setNotesOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const currentRef = useRef(0);
  const sectionsRef = useRef([]);

  const go = useCallback((i) => {
    const secs = sectionsRef.current;
    if (!secs.length) return;
    const target = Math.max(0, Math.min(secs.length - 1, i));
    secs[target].scrollIntoView({ behavior: 'smooth' });
  }, []);

  const toggleNotes = useCallback(() => setNotesOpen((n) => !n), []);

  const toggleFullscreen = useCallback(() => {
    try {
      if (document.fullscreenElement) document.exitFullscreen();
      else document.documentElement.requestFullscreen()?.catch(() => {});
    } catch {
      /* full screen not allowed here */
    }
  }, []);

  useEffect(() => {
    const secs = [...document.querySelectorAll('.s')];
    sectionsRef.current = secs;

    const updateHeader = () => {
      const sec = secs[currentRef.current];
      setSolid(window.scrollY > 40 && sec && !sec.classList.contains('dark'));
    };

    const sectionObserver = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('in');
          else if (e.intersectionRatio === 0) e.target.classList.remove('in');
          if (e.isIntersecting && e.intersectionRatio > 0.5) {
            currentRef.current = secs.indexOf(e.target);
            setCurrent(currentRef.current);
            updateHeader();
          }
        }),
      { threshold: [0, 0.2, 0.55] }
    );
    secs.forEach((s) => sectionObserver.observe(s));

    // Lazy-load videos: only download and play when visible
    const videoObserver = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          const v = e.target;
          if (e.isIntersecting) {
            if (!v.src) v.src = v.dataset.src;
            v.muted = true;
            v.play()?.catch(() => {});
          } else v.pause();
        }),
      { threshold: 0.15 }
    );
    document.querySelectorAll('video[data-src]').forEach((v) => videoObserver.observe(v));

    const onKey = (e) => {
      if (e.target.closest?.('input,textarea')) return;
      const k = e.key;
      if (['ArrowDown', 'ArrowRight', 'PageDown', ' '].includes(k)) { e.preventDefault(); go(currentRef.current + 1); }
      else if (['ArrowUp', 'ArrowLeft', 'PageUp'].includes(k)) { e.preventDefault(); go(currentRef.current - 1); }
      else if (k === 'Home') { e.preventDefault(); go(0); }
      else if (k === 'End') { e.preventDefault(); go(secs.length - 1); }
      else if (k === 'n' || k === 'N') toggleNotes();
      else if (k === 'f' || k === 'F') toggleFullscreen();
    };

    window.addEventListener('scroll', updateHeader, { passive: true });
    document.addEventListener('keydown', onKey);
    return () => {
      sectionObserver.disconnect();
      videoObserver.disconnect();
      window.removeEventListener('scroll', updateHeader);
      document.removeEventListener('keydown', onKey);
    };
  }, [go, toggleNotes, toggleFullscreen]);

  return { current, go, notesOpen, toggleNotes, toggleFullscreen, solid };
}
