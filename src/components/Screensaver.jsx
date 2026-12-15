import React, { useEffect, useRef } from 'react';

// Starfield screensaver. Any key, click or mouse move wakes the desktop.
const Screensaver = ({ onWake }) => {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current, g = c.getContext('2d');
    const fit = () => { c.width = window.innerWidth; c.height = window.innerHeight; };
    fit();
    const stars = Array.from({ length: 220 }, () => ({ x: Math.random() * 2 - 1, y: Math.random() * 2 - 1, z: Math.random() }));
    let raf;
    const frame = () => {
      const w = c.width, h = c.height;
      g.fillStyle = 'rgba(0,0,0,0.35)'; g.fillRect(0, 0, w, h);
      for (const s of stars) {
        s.z -= 0.006;
        if (s.z <= 0.01) { s.x = Math.random() * 2 - 1; s.y = Math.random() * 2 - 1; s.z = 1; }
        const px = w / 2 + (s.x / s.z) * w / 2, py = h / 2 + (s.y / s.z) * h / 2;
        const size = (1 - s.z) * 3;
        g.fillStyle = `rgba(255,255,255,${1 - s.z})`;
        g.fillRect(px, py, size, size);
      }
      g.fillStyle = 'rgba(255,255,255,0.5)'; g.font = '14px "Courier New", monospace';
      g.fillText('HARRIS 98 - move the mouse to wake', 20, h - 20);
      raf = requestAnimationFrame(frame);
    };
    frame();
    // Ignore the tiny mouse jitter right after the screensaver starts.
    const armed = setTimeout(() => {
      window.addEventListener('mousemove', onWake, { once: true });
    }, 600);
    window.addEventListener('keydown', onWake, { once: true });
    window.addEventListener('resize', fit);
    return () => {
      cancelAnimationFrame(raf); clearTimeout(armed);
      window.removeEventListener('mousemove', onWake); window.removeEventListener('keydown', onWake); window.removeEventListener('resize', fit);
    };
  }, [onWake]);
  return <canvas ref={ref} onClick={onWake} style={{ position: 'fixed', inset: 0, zIndex: 200000, background: '#000', cursor: 'none' }} />;
};

export default Screensaver;
