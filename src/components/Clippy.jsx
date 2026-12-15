import React, { useState, useEffect } from 'react';

const Clippy = ({ windows }) => {
  const [isVisible, setIsVisible] = useState(true);
  const [isIdle, setIsIdle] = useState(false);

  // Tips for the window on top; the idle hint after 5 seconds with nothing open.
  const TIPS = {
    hidayahApp: "That's Hidayah, Harris's final year project. Try the Quran tab!",
    notepad: "It looks like you're reading a resume. Would you like to hire Harris?",
    viewer: 'Reading the README? Good taste.',
    explorer: 'Psst... sign the guestbook before you leave.',
    terminal: 'Try typing SYSINFO. Or START hidayah.',
    winamp: 'Those tunes are synthesized live. Turn it up!',
    paint: "It looks like you're making art. Don't forget to save!",
    projects: 'Double-click Hidayah, then Hidayah.exe.',
    system: "Checking system specs... Yep, you're running on pure talent.",
    find: 'Try searching for "roman urdu".',
  };
  const top = Object.values(windows)
    .filter((w) => w.isOpen && !w.isMinimized)
    .sort((x, y) => y.zIndex - x.zIndex)[0];
  const anyAppOpen = Boolean(top);

  useEffect(() => {
    if (anyAppOpen) return undefined;
    const idle = setTimeout(() => setIsIdle(true), 5000);
    return () => {
      clearTimeout(idle);
      setIsIdle(false);
    };
  }, [anyAppOpen]);

  let text = TIPS[top?.id] || "Hi! I'm Clippy, your portfolio assistant.";
  if (!top && isIdle) text = "Need help? Click 'Start' to explore.";

  if (!isVisible) return null;

  return (
    <div style={{
      position: 'fixed',
      bottom: '40px', // Sit just above the taskbar
      right: '20px',
      zIndex: 1000000,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      pointerEvents: 'none' // CONTAINER ignores clicks (lets you click desktop behind it)
    }}>
      {/* Speech Bubble */}
      <div 
        onClick={() => setIsVisible(false)} // Click bubble to close
        style={{
          backgroundColor: '#FFFFE1',
          border: '1px solid black',
          borderRadius: '5px',
          padding: '10px',
          fontSize: '12px',
          color: 'black',
          marginBottom: '2px', // Tighter gap
          maxWidth: '140px',
          boxShadow: '2px 2px 5px rgba(0,0,0,0.2)',
          position: 'relative',
          pointerEvents: 'auto', // RE-ENABLE clicks for the bubble
          cursor: 'pointer',
          fontFamily: 'Tahoma, sans-serif'
      }}>
        {text}
        {/* Little arrow pointing down */}
        <div style={{
            position: 'absolute', bottom: '-6px', left: '50%', 
            width: '10px', height: '10px', 
            backgroundColor: '#FFFFE1', 
            borderBottom: '1px solid black', borderRight: '1px solid black', 
            transform: 'rotate(45deg) translateX(-50%)',
            marginLeft: '-5px' // Center the arrow perfectly
        }}></div>
      </div>

      {/* Clippy Image */}
      <img 
        src="https://media.tenor.com/J_YfC28iX54AAAAi/clippy-microsoft.gif" 
        alt="Clippy"
        onError={(e) => { e.currentTarget.style.display = 'none'; }} // hide if the gif can't load
        onClick={() => setIsVisible(false)} // Click Clippy to close
        style={{ 
            width: '80px', 
            height: 'auto', 
            pointerEvents: 'auto', // RE-ENABLE clicks for the image
            cursor: 'pointer'
        }}
      />
    </div>
  );
};

export default Clippy;