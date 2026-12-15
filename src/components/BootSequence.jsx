import React, { useState, useEffect } from 'react';

const BootSequence = ({ onComplete, startAt = 'off' }) => {
  const [stage, setStage] = useState(startAt); // 'off' -> 'bios' -> 'splash' -> 'complete'
  
  // Audio ref to preload the sound
  const audioRef = React.useRef(new Audio('startup.mp3'));

  // About 3 seconds in all: BIOS lines appear one by one, then the splash.
  const [lines, setLines] = useState(0);
  const finish = React.useCallback(() => {
    const audio = audioRef.current;
    audio.volume = 0.07;
    audio.play().catch(() => {}); // the power-on click allows sound
    try { sessionStorage.setItem('h98_booted', '1'); } catch { /* private mode */ }
    onComplete();
  }, [onComplete]);

  useEffect(() => {
    if (stage === 'bios') {
      const tick = setInterval(() => setLines((n) => n + 1), 160);
      const next = setTimeout(() => setStage('splash'), 1600);
      return () => { clearInterval(tick); clearTimeout(next); };
    }
    if (stage === 'splash') {
      const timer = setTimeout(finish, 1400);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [stage, finish]);

  // Any key or click: power on, or skip straight to the desktop.
  useEffect(() => {
    const go = () => (stage === 'off' ? setStage('bios') : finish());
    const onKey = (e) => { if (!e.repeat) go(); };
    window.addEventListener('keydown', onKey);
    const t = setTimeout(() => window.addEventListener('click', go), 0); // not the click that got us here
    return () => { window.removeEventListener('keydown', onKey); clearTimeout(t); window.removeEventListener('click', go); };
  }, [stage, finish]);

  // STAGE 1: POWER BUTTON (Click to Start)
  if (stage === 'off') {
    return (
      <div 
        style={{
          position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
          backgroundColor: 'black', color: 'white', display: 'flex', 
          alignItems: 'center', justifyContent: 'center', cursor: 'pointer', zIndex: 99999,
          fontFamily: "'Courier New', monospace"
        }}
      >
        <div style={{textAlign: 'center'}}>
          <p>[ SYSTEM HALTED ]</p>
          <p className="blink">Press any key (or click) to turn on...</p>
        </div>
      </div>
    );
  }

  // STAGE 2: BIOS SCREEN
  if (stage === 'bios') {
    return (
      <div style={{
        position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
        backgroundColor: 'black', color: '#c0c0c0', padding: '40px', 
        fontFamily: "'Courier New', monospace", fontSize: '16px', zIndex: 99999
      }}>
        {[
          <React.Fragment key={0}><p>Award Modular BIOS v4.51PG, An Energy Star Ally</p></React.Fragment>,
          <React.Fragment key={1}><p>Copyright (C) 1984-98, Award Software, Inc.</p></React.Fragment>,
          <React.Fragment key={2}><br/></React.Fragment>,
          <React.Fragment key={3}><p>PENTIUM II-MMX CPU at 233MHz</p></React.Fragment>,
          <React.Fragment key={4}><p>Memory Test: <span style={{color: 'white'}}>65536K OK</span></p></React.Fragment>,
          <React.Fragment key={5}><br/></React.Fragment>,
          <React.Fragment key={6}><p>Award Plug and Play BIOS Extension v1.0A</p></React.Fragment>,
          <React.Fragment key={7}><p>Detecting HDD Primary Master ... <span style={{color: 'white'}}>QUANTUM FIREBALL</span></p></React.Fragment>,
          <React.Fragment key={8}><p>Detecting HDD Primary Slave  ... <span style={{color: 'white'}}>None</span></p></React.Fragment>,
          <React.Fragment key={9}><p style={{marginTop: '50px'}}>Starting Windows 98...</p></React.Fragment>
        ].slice(0, lines + 1)}
        <div style={{
            position: 'absolute', bottom: 20, left: 20, border: '1px solid white', padding: '2px'
        }}>
            Press any key to skip
        </div>
      </div>
    );
  }

  // STAGE 3: SPLASH SCREEN
  if (stage === 'splash') {
    return (
      <div style={{
        position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
        backgroundColor: '#000', // Black background for the "letterbox" effect
        display: 'flex', 
        flexDirection: 'column', // Stack image and bar vertically
        alignItems: 'center', 
        justifyContent: 'center', 
        zIndex: 99999
      }}>
        {/* The Boot Logo */}
        <img 
          src="boot-logo.png" // Pointing to your local file in public/
          alt="Windows 98 Boot" 
          style={{ 
            width: '600px', // Fixed size for authenticity
            maxWidth: '90%', // Responsive for mobile
            height: 'auto', 
            imageRendering: 'pixelated' // Keeps it crisp
          }}
        />
        
        {/* The Loading Bar - Placed distinct from the image */}
        <div style={{
            marginTop: '20px',
            width: '300px', 
            height: '15px',
            border: '2px solid #808080', // Gray border like authentic 98
            backgroundColor: '#c0c0c0', // Light gray background
            position: 'relative',
            overflow: 'hidden'
        }}>
           {/* The Moving Gradient Block */}
           <div style={{
              width: '100%',
              height: '100%',
              background: 'linear-gradient(90deg, transparent 0%, #000080 25%, #000080 50%, transparent 100%)',
              animation: 'loading 1.2s infinite linear',
              transform: 'translateX(-100%)' // Start off-screen
           }}></div>
        </div>

        <style>{`
          @keyframes loading {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(100%); }
          }
        `}</style>
      </div>
    );
  }

  return null;
};

export default BootSequence;