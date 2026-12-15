import React, { useState, useEffect } from 'react';

const BootSequence = ({ onComplete, startAt = 'off' }) => {
  const [stage, setStage] = useState(startAt); // 'off' -> 'bios' -> 'splash' -> 'complete'
  
  // Audio ref to preload the sound
  const audioRef = React.useRef(new Audio('startup.mp3'));

  useEffect(() => {
    if (stage === 'bios') {
      // 1. BIOS Stage (lasts 4 seconds)
      const timer = setTimeout(() => setStage('splash'), 4000);
      return () => clearTimeout(timer);
    } 
    
    if (stage === 'splash') {
      // 2. Splash Stage (lasts 3 seconds)
      const timer = setTimeout(() => {
        // Play sound right before desktop appears
        const audio = audioRef.current;
        audio.volume = 0.07; // Low volume
        audio.play().catch(e => console.error(e));
        
        onComplete(); // Tell App.jsx we are done
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [stage, onComplete]);

  // STAGE 1: POWER BUTTON (Click to Start)
  if (stage === 'off') {
    return (
      <div 
        onClick={() => setStage('bios')}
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
        <p>Award Modular BIOS v4.51PG, An Energy Star Ally</p>
        <p>Copyright (C) 1984-98, Award Software, Inc.</p>
        <br/>
        <p>PENTIUM II-MMX CPU at 233MHz</p>
        <p>Memory Test: <span style={{color: 'white'}}>65536K OK</span></p>
        <br/>
        <p>Award Plug and Play BIOS Extension v1.0A</p>
        <p>Detecting HDD Primary Master ... <span style={{color: 'white'}}>QUANTUM FIREBALL</span></p>
        <p>Detecting HDD Primary Slave  ... <span style={{color: 'white'}}>None</span></p>
        <br/><br/>
        <p style={{marginTop: '50px'}}>Starting Windows 98...</p>
        <div style={{
            position: 'absolute', bottom: 20, left: 20, border: '1px solid white', padding: '2px'
        }}>
            Press <b>DEL</b> to enter SETUP
        </div>
      </div>
    );
  }

  // STAGE 3: SPLASH SCREEN
  // ... (keep the rest of the file the same, only replace Stage 3)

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
              animation: 'loading 2s infinite linear',
              transform: 'translateX(-100%)' // Start off-screen
           }}></div>
        </div>

        <style>{`
          @keyframes loading {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(100%); }
          }
          .blink { animation: blinker 1s linear infinite; }
          @keyframes blinker { 50% { opacity: 0; } }
        `}</style>
      </div>
    );
  }

  return null;
};

export default BootSequence;