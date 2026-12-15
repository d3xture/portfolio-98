import React, { useEffect, useRef, useState } from 'react';

// A working media player: original chiptunes synthesized live with Web Audio, plus a visualizer.
// Each lead/bass step is an eighth note; '-' is a rest.
const TRACKS = [
  {
    title: 'Harris - Boot Sequence',
    bpm: 132,
    lead: 'E5 G5 B5 G5 E5 - D5 E5 | G5 A5 B5 - A5 G5 E5 - | C5 E5 G5 E5 C5 - B4 C5 | E5 D5 C5 B4 - - - - | E5 G5 B5 G5 E5 - D5 E5 | G5 A5 B5 D6 B5 A5 G5 - | A5 G5 E5 D5 E5 - G5 - | E5 - - - - - - -',
    bass: 'E2 E3 E2 E3 E2 E3 E2 E3 | E2 E3 E2 E3 E2 E3 E2 E3 | C2 C3 C2 C3 C2 C3 C2 C3 | B1 B2 B1 B2 B1 B2 B1 B2 | E2 E3 E2 E3 E2 E3 E2 E3 | G2 G3 G2 G3 G2 G3 G2 G3 | A2 A3 A2 A3 D2 D3 D2 D3 | E2 E3 E2 E3 E2 E3 E2 E3',
  },
  {
    title: 'Harris - Late Night Commit',
    bpm: 96,
    lead: 'A4 - C5 - E5 - D5 C5 | B4 - - - G4 - - - | A4 - C5 - E5 - G5 E5 | D5 - - - - - - - | F4 - A4 - C5 - B4 A4 | G4 - - - E4 - G4 - | A4 - - - - - - - | - - - - - - - -',
    bass: 'A2 - A2 - A2 - A2 - | G2 - G2 - G2 - G2 - | F2 - F2 - F2 - F2 - | G2 - G2 - G2 - G2 - | F2 - F2 - F2 - F2 - | E2 - E2 - E2 - E2 - | A2 - A2 - A2 - A2 - | A2 - - - - - - -',
  },
  {
    title: 'Harris - Node Tree Groove',
    bpm: 118,
    lead: 'D5 - F5 A5 - F5 D5 - | C5 - E5 G5 - E5 C5 - | D5 - F5 A5 - C6 A5 F5 | G5 - - - E5 - - - | D5 - F5 A5 - F5 D5 - | C5 - E5 G5 - A5 G5 E5 | F5 E5 D5 C5 D5 - A4 - | D5 - - - - - - -',
    bass: 'D2 D2 - D2 A2 - D2 - | C2 C2 - C2 G2 - C2 - | D2 D2 - D2 A2 - D2 - | G2 G2 - G2 C3 - G2 - | D2 D2 - D2 A2 - D2 - | C2 C2 - C2 G2 - C2 - | Bb1 Bb1 - Bb1 F2 - Bb1 - | D2 - - - - - - -',
  },
];

const SEMI = { C: 0, 'C#': 1, Db: 1, D: 2, 'D#': 3, Eb: 3, E: 4, F: 5, 'F#': 6, Gb: 6, G: 7, 'G#': 8, Ab: 8, A: 9, 'A#': 10, Bb: 10, B: 11 };
const freq = (n) => {
  const m = /^([A-G][b#]?)(\d)$/.exec(n);
  return m ? 440 * 2 ** ((SEMI[m[1]] + (Number(m[2]) + 1) * 12 - 69) / 12) : 0;
};
const steps = (s) => s.split(/\s+/).filter((t) => t && t !== '|');
const fmt = (sec) => `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, '0')}`;

const Winamp = () => {
  const [index, setIndex] = useState(0);
  const [state, setState] = useState('stopped'); // playing | paused | stopped
  const [volume, setVolume] = useState(0.5);
  const [elapsed, setElapsed] = useState(0);
  const audio = useRef(null); // { ctx, master, analyser }
  const timer = useRef(null);
  const canvas = useRef(null);
  const track = TRACKS[index];
  const lead = steps(track.lead), bass = steps(track.bass);
  const stepDur = 60 / track.bpm / 2;
  const length = lead.length * stepDur;

  const ensure = () => {
    if (audio.current) return audio.current;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    const ctx = new Ctx();
    const master = ctx.createGain();
    const analyser = ctx.createAnalyser();
    analyser.fftSize = 64;
    master.connect(analyser);
    analyser.connect(ctx.destination);
    audio.current = { ctx, master, analyser };
    return audio.current;
  };

  // Schedule the whole loop from step `from`, and keep a timer that re-schedules at the end.
  const schedule = (from = 0) => {
    const a = ensure();
    if (!a) return;
    const { ctx, master } = a;
    master.gain.value = volume * 0.25;
    const t0 = ctx.currentTime + 0.05 - from * stepDur;
    const voice = (notes, type, gain) => notes.forEach((n, i) => {
      if (i < from || n === '-') return;
      const f = freq(n);
      if (!f) return;
      let len = 1;
      while (notes[i + len] === '-' && len < 4) len++;
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = type; o.frequency.value = f;
      const start = t0 + i * stepDur, end = start + len * stepDur * 0.92;
      g.gain.setValueAtTime(0, start);
      g.gain.linearRampToValueAtTime(gain, start + 0.01);
      g.gain.exponentialRampToValueAtTime(0.001, end);
      o.connect(g); g.connect(master);
      o.start(start); o.stop(end + 0.02);
      a.nodes = [...(a.nodes || []), o];
    });
    voice(lead, 'square', 0.35);
    voice(bass, 'triangle', 0.6);
    a.startedAt = t0;
    clearInterval(timer.current);
    timer.current = setInterval(() => {
      const pos = ctx.currentTime - a.startedAt;
      setElapsed(Math.max(0, pos));
      if (pos >= length) { a.nodes = []; schedule(0); }
    }, 200);
  };

  const silence = () => {
    clearInterval(timer.current);
    const a = audio.current;
    if (a?.nodes) { a.nodes.forEach((o) => { try { o.stop(); } catch { /* already stopped */ } }); a.nodes = []; }
  };

  const play = () => {
    const a = ensure();
    if (!a) return;
    a.ctx.resume();
    silence();
    schedule(state === 'paused' ? Math.floor(elapsed / stepDur) : 0);
    setState('playing');
  };
  const pause = () => { if (state === 'playing') { silence(); setState('paused'); } };
  const stop = () => { silence(); setElapsed(0); setState('stopped'); };
  const skip = (d) => { silence(); setElapsed(0); setIndex((i) => (i + d + TRACKS.length) % TRACKS.length); setState((s) => (s === 'playing' ? 'switch' : 'stopped')); };

  // Start the new track after a skip while playing.
  useEffect(() => {
    if (state === 'switch') { schedule(0); setState('playing'); } // eslint-disable-line react-hooks/set-state-in-effect
  }, [state]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => { if (audio.current) audio.current.master.gain.value = volume * 0.25; }, [volume]);

  // Visualizer
  useEffect(() => {
    let raf;
    const draw = () => {
      const c = canvas.current;
      if (c) {
        const g = c.getContext('2d');
        g.fillStyle = '#000'; g.fillRect(0, 0, c.width, c.height);
        const a = audio.current;
        const data = new Uint8Array(32);
        if (a && state === 'playing') a.analyser.getByteFrequencyData(data);
        const w = c.width / 20;
        for (let i = 0; i < 20; i++) {
          const h = Math.max(1, (data[i] / 255) * c.height);
          for (let y = 0; y < h; y += 3) {
            g.fillStyle = y > c.height * 0.7 ? '#ff3b00' : y > c.height * 0.4 ? '#ffd000' : '#00e000';
            g.fillRect(i * w + 1, c.height - y - 2, w - 2, 2);
          }
        }
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(raf);
  }, [state]);

  useEffect(() => () => { silence(); audio.current?.ctx.close(); }, []);

  const lcd = { background: '#000', color: '#00e000', fontFamily: "'Courier New', monospace", border: '1px solid #3a3a3a', boxShadow: 'inset 1px 1px #000, inset -1px -1px #555' };
  const btn = { minWidth: 0, padding: '2px 8px', fontSize: 11 };

  return (
    <div style={{ background: 'linear-gradient(#3b3b4f, #23232f)', color: '#ccc', height: '100%', padding: 8, display: 'flex', flexDirection: 'column', gap: 6, boxSizing: 'border-box', fontSize: 11 }}>
      <div style={{ display: 'flex', gap: 6 }}>
        <div style={{ ...lcd, padding: '4px 8px', fontSize: 22, minWidth: 64, textAlign: 'right' }}>{fmt(elapsed)}</div>
        <div style={{ ...lcd, flexGrow: 1, overflow: 'hidden', padding: '4px 6px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div style={{ whiteSpace: 'nowrap', overflow: 'hidden' }}>
            <div className={state === 'playing' ? 'ie-marquee' : ''}>{index + 1}. {track.title} ({fmt(length)})</div>
          </div>
          <div style={{ color: '#7f7' }}>{track.bpm} BPM &middot; 8-bit &middot; {state.toUpperCase()}</div>
        </div>
      </div>
      <canvas ref={canvas} width={260} height={48} style={{ ...lcd, width: '100%', height: 48 }} />
      <div style={{ height: 6, background: '#111', border: '1px solid #444' }}>
        <div style={{ width: `${Math.min(100, (elapsed / length) * 100)}%`, height: '100%', background: '#e0c000' }} />
      </div>
      <div style={{ display: 'flex', gap: 3, alignItems: 'center', flexWrap: 'wrap' }}>
        <button style={btn} onClick={() => skip(-1)} aria-label="Previous">|&lt;</button>
        <button style={btn} onClick={play} aria-label="Play">&#9654;</button>
        <button style={btn} onClick={pause} aria-label="Pause">||</button>
        <button style={btn} onClick={stop} aria-label="Stop">&#9632;</button>
        <button style={btn} onClick={() => skip(1)} aria-label="Next">&gt;|</button>
        <label style={{ display: 'flex', alignItems: 'center', gap: 4, marginLeft: 'auto', color: '#ddd' }}>
          Vol <input type="range" min="0" max="1" step="0.05" value={volume} onChange={(e) => setVolume(Number(e.target.value))} style={{ width: 70 }} />
        </label>
      </div>
      <div style={{ ...lcd, flexGrow: 1, padding: 4, overflow: 'auto' }}>
        {TRACKS.map((t, i) => (
          <div key={t.title} onDoubleClick={() => { silence(); setElapsed(0); setIndex(i); setState('switch'); }}
            style={{ cursor: 'pointer', color: i === index ? '#fff' : '#00e000', background: i === index ? '#0000c0' : 'transparent', padding: '1px 3px' }}>
            {i + 1}. {t.title} <span style={{ float: 'right' }}>{fmt(steps(t.lead).length * 30 / t.bpm)}</span>
          </div>
        ))}
        <div style={{ color: '#5a5', marginTop: 4 }}>Original tunes, synthesized live. Double-click a track.</div>
      </div>
    </div>
  );
};

export default Winamp;
