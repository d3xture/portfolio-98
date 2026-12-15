import React, { useEffect, useRef, useState } from 'react';

// Native size of the phone screen the app is rendered at.
const SCREEN_W = 375;
const SCREEN_H = 760;
const BEZEL_X = 14;
const BEZEL_TOP = 34;
const BEZEL_BOTTOM = 40;
const PHONE_W = SCREEN_W + BEZEL_X * 2;
const PHONE_H = SCREEN_H + BEZEL_TOP + BEZEL_BOTTOM;

// Runs a real web app inside a Windows 98-styled phone, scaled to fit the window.
const PhoneEmulator = ({ src, label = 'Harris Mobile 98', note }) => {
  const stageRef = useRef(null);
  const [scale, setScale] = useState(0.8);
  const [reloadKey, setReloadKey] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return undefined;
    const fit = () => {
      const { width, height } = el.getBoundingClientRect();
      setScale(Math.max(0.3, Math.min(1, (width - 16) / PHONE_W, (height - 16) / PHONE_H)));
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const restart = () => { setLoading(true); setReloadKey((k) => k + 1); };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ display: 'flex', gap: 4, padding: 3 }}>
        <button onClick={restart}>Restart app</button>
        <button onClick={() => window.open(src, '_blank', 'noopener,noreferrer')}>Open in new tab</button>
      </div>

      <div
        ref={stageRef}
        style={{
          flexGrow: 1, minHeight: 0, overflow: 'hidden', position: 'relative',
          background: '#008080',
          boxShadow: 'inset -1px -1px #fff, inset 1px 1px #0a0a0a, inset -2px -2px #dfdfdf, inset 2px 2px #808080',
        }}
      >
        <div
          style={{
            position: 'absolute', left: '50%', top: '50%',
            width: PHONE_W, height: PHONE_H,
            transform: `translate(-50%, -50%) scale(${scale})`,
            background: '#c0c0c0', borderRadius: 26,
            boxShadow: 'inset -2px -2px #0a0a0a, inset 2px 2px #fff, inset -4px -4px #808080, inset 4px 4px #dfdfdf, 4px 4px 0 rgba(0,0,0,0.35)',
          }}
        >
          {/* Earpiece */}
          <div style={{
            position: 'absolute', top: 14, left: '50%', transform: 'translateX(-50%)',
            width: 70, height: 6, borderRadius: 3, background: '#808080', boxShadow: 'inset 1px 1px #0a0a0a',
          }} />
          {/* Screen */}
          <div style={{
            position: 'absolute', top: BEZEL_TOP, left: BEZEL_X, width: SCREEN_W, height: SCREEN_H,
            background: 'white', overflow: 'hidden',
            boxShadow: '0 0 0 2px #808080, 0 0 0 3px #fff',
          }}>
            {loading && (
              <div style={{
                position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center', gap: 10, background: '#c0c0c0', fontSize: 12,
              }}>
                <img src="icons/application_hourglass-0.png" alt="" style={{ width: 32, height: 32 }} />
                Loading app...
              </div>
            )}
            <iframe
              key={reloadKey}
              src={src}
              title="App emulator"
              onLoad={() => setLoading(false)}
              style={{ width: '100%', height: '100%', border: 0, display: 'block' }}
              allow="geolocation; autoplay; clipboard-write"
            />
          </div>
          {/* Label */}
          <div style={{
            position: 'absolute', bottom: 12, left: 0, right: 0, textAlign: 'center',
            fontSize: 11, fontWeight: 'bold', color: '#404040', letterSpacing: 1,
          }}>
            {label}
          </div>
        </div>
      </div>

      {note && (
        <div className="status-bar" style={{ marginTop: 2 }}>
          <p className="status-bar-field">{note}</p>
        </div>
      )}
    </div>
  );
};

export default PhoneEmulator;
