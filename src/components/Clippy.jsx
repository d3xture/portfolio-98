import React, { useState, useEffect } from 'react';

// Tips for the window on top. Clicking the paperclip cycles through the general tips.
const TIPS = {
  hidayahApp: "That's Hidayah, Harris's final year project. Try the Quran tab!",
  notepad: "It looks like you're reading a resume. Would you like to hire Harris?",
  viewer: 'Reading the README? Good taste.',
  explorer: 'Psst... sign the guestbook before you leave.',
  terminal: 'Try typing SYSINFO. Or START hidayah.',
  winamp: 'Those tunes are synthesized live. Turn it up!',
  paint: "It looks like you're making art. Don't forget to save!",
  projects: 'Double-click Hidayah, then Hidayah.exe.',
  system: 'Open Device Manager to see the skills tree.',
  find: 'Try searching for "roman urdu".',
};
const GENERAL = [
  "Hi! I'm Clippy. Click me for tips.",
  'Open My Projects > Hidayah > Hidayah.exe to run a real app.',
  'Start > Run... and type "resume".',
  'Harris works in Python: data, ML and RAG.',
  'MS-DOS Prompt understands "dir", "cd" and "type".',
  'Leave the PC idle for a minute...',
];

// An original paperclip drawn in SVG, with eyes that blink.
const Paperclip = () => (
  <svg width="64" height="96" viewBox="0 0 64 96" aria-hidden="true" className="clippy-body">
    <path
      d="M22 86 V22 a12 12 0 0 1 24 0 V74 a7 7 0 0 1 -14 0 V30"
      fill="none" stroke="#8a8f99" strokeWidth="6" strokeLinecap="round"
    />
    <path
      d="M22 86 V22 a12 12 0 0 1 24 0 V74 a7 7 0 0 1 -14 0 V30"
      fill="none" stroke="#d9dde3" strokeWidth="2.5" strokeLinecap="round"
    />
    <g className="clippy-eyes">
      <ellipse cx="25" cy="30" rx="7" ry="8" fill="#fff" stroke="#333" strokeWidth="1.5" />
      <ellipse cx="42" cy="30" rx="7" ry="8" fill="#fff" stroke="#333" strokeWidth="1.5" />
      <circle cx="27" cy="31" r="3" fill="#111" />
      <circle cx="44" cy="31" r="3" fill="#111" />
    </g>
    <path d="M17 19 q8 -7 15 -1" fill="none" stroke="#333" strokeWidth="2" strokeLinecap="round" />
    <path d="M36 18 q7 -6 14 0" fill="none" stroke="#333" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const Clippy = ({ windows }) => {
  // false: tucked away as a small button. Starts tucked away on phones, where it would cover the window.
  const [open, setOpen] = useState(() => typeof window === 'undefined' || window.innerWidth >= 700);
  const [isIdle, setIsIdle] = useState(false);
  const [tip, setTip] = useState(-1); // -1: tip for the top window; else a GENERAL tip

  const top = Object.values(windows)
    .filter((w) => w.isOpen && !w.isMinimized)
    .sort((x, y) => y.zIndex - x.zIndex)[0];
  const anyAppOpen = Boolean(top);
  const [lastTop, setLastTop] = useState(top?.id);
  if (top?.id !== lastTop) { setLastTop(top?.id); setTip(-1); } // a new window gets its own tip

  useEffect(() => {
    if (anyAppOpen) return undefined;
    const idle = setTimeout(() => setIsIdle(true), 5000);
    return () => { clearTimeout(idle); setIsIdle(false); };
  }, [anyAppOpen]);

  let text = tip >= 0 ? GENERAL[tip] : TIPS[top?.id] || GENERAL[0];
  if (tip < 0 && !top && isIdle) text = "Need help? Click 'Start' to explore.";

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        title="Show Clippy"
        style={{ position: 'fixed', bottom: 40, right: 12, zIndex: 1000000, minWidth: 0, padding: '2px 6px' }}
      >
        📎
      </button>
    );
  }

  return (
    <div style={{
      position: 'fixed', bottom: 40, right: 16, zIndex: 1000000,
      display: 'flex', flexDirection: 'column', alignItems: 'center', pointerEvents: 'none',
    }}>
      <div style={{
        backgroundColor: '#FFFFE1', border: '1px solid black', borderRadius: 5,
        padding: '8px 22px 8px 10px', fontSize: 12, color: 'black', marginBottom: 4,
        maxWidth: 170, boxShadow: '2px 2px 5px rgba(0,0,0,0.2)', position: 'relative',
        pointerEvents: 'auto', fontFamily: 'Tahoma, sans-serif',
      }}>
        {text}
        <span
          role="button" tabIndex={0} aria-label="Hide Clippy"
          onClick={() => setOpen(false)}
          onKeyDown={(e) => e.key === 'Enter' && setOpen(false)}
          style={{ position: 'absolute', top: 2, right: 6, cursor: 'pointer', fontWeight: 'bold' }}
        >
          ×
        </span>
        <div style={{
          position: 'absolute', bottom: -6, left: '50%', width: 10, height: 10, backgroundColor: '#FFFFE1',
          borderBottom: '1px solid black', borderRight: '1px solid black',
          transform: 'rotate(45deg) translateX(-50%)', marginLeft: -5,
        }} />
      </div>
      <button
        onClick={() => setTip((t) => (t < 0 ? 1 : (t + 1) % GENERAL.length))}
        title="Click for another tip"
        style={{ all: 'unset', cursor: 'pointer', pointerEvents: 'auto' }}
      >
        <Paperclip />
      </button>
    </div>
  );
};

export default Clippy;
