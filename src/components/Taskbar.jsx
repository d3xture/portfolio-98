import React, { useState, useEffect } from 'react';

const Taskbar = ({ windows, onToggle, onStartClick, startMenuOpen }) => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Format time as HH:MM AM/PM
  const formatTime = (date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div style={{
      position: 'fixed',
      bottom: 0,
      left: 0,
      right: 0,
      height: '30px', // Fixed height
      backgroundColor: '#c0c0c0',
      borderTop: '2px solid white',
      display: 'flex',
      alignItems: 'center',
      padding: '2px',
      zIndex: 99000, // High, but Clippy will be higher
      userSelect: 'none'
    }}>
      
      {/* 1. START BUTTON (Fixed Width) */}
      <button 
        onClick={onStartClick}
        style={{
          display: 'flex',
          alignItems: 'center',
          fontWeight: 'bold',
          padding: '2px 5px',
          height: '24px',
          marginRight: '5px',
          border: startMenuOpen ? '2px inset white' : '2px outset white',
          backgroundColor: startMenuOpen ? '#e0e0e0' : '#c0c0c0',
          cursor: 'pointer',
          active: { border: '2px inset white' } // Visual click effect
        }}
      >
        <img 
          src="https://win98icons.alexmeub.com/icons/png/windows_slanted-1.png" 
          alt="icon" 
          style={{ width: '18px', height: '18px', marginRight: '3px' }} 
        />
        Start
      </button>

      {/* 2. DIVIDER */}
      <div style={{ width: '2px', height: '22px', borderLeft: '1px solid gray', borderRight: '1px solid white', marginRight: '5px' }}></div>
      <div style={{ width: '2px', height: '22px', borderLeft: '1px solid gray', borderRight: '1px solid white', marginRight: '5px' }}></div>

      {/* 3. WINDOW LIST (Middle Section - THIS GROWS) */}
      <div style={{ 
        flexGrow: 1, // This forces the middle to take all available space
        display: 'flex', 
        gap: '2px', 
        overflow: 'hidden' // Prevents overflow if too many windows
      }}>
        {windows.map(win => (
          <button
            key={win.id}
            onClick={() => onToggle(win.id)}
            style={{
              height: '24px',
              minWidth: '100px', // Minimum width for readability
              maxWidth: '160px', // Maximum width like real Win98
              flexGrow: 1,       // Share space evenly
              display: 'flex',
              alignItems: 'center',
              padding: '2px 5px',
              border: (win.isOpen && !win.isMinimized && win.zIndex === Math.max(...windows.map(w => w.zIndex))) 
                      ? '2px inset white' // Active (pushed in)
                      : '2px outset white', // Inactive (popped out)
              backgroundColor: (win.isOpen && !win.isMinimized && win.zIndex === Math.max(...windows.map(w => w.zIndex)))
                      ? '#e0e0e0' // Checkerboard pattern simulated by lighter gray
                      : '#c0c0c0',
              cursor: 'pointer',
              fontSize: '11px',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              fontWeight: (win.isOpen && !win.isMinimized) ? 'bold' : 'normal'
            }}
          >
            {/* Try to match icon to window title */}
            <img 
              src={
                win.id.includes('paint') ? "https://win98icons.alexmeub.com/icons/png/paint_file-2.png" :
                win.id.includes('notepad') ? "https://win98icons.alexmeub.com/icons/png/notepad-5.png" :
                win.id.includes('terminal') ? "https://win98icons.alexmeub.com/icons/png/console_prompt-0.png" :
                "https://win98icons.alexmeub.com/icons/png/application_hourglass-0.png"
              } 
              alt="" 
              style={{ width: '16px', height: '16px', marginRight: '5px' }} 
            />
            {win.title}
          </button>
        ))}
      </div>

      {/* 4. SYSTEM TRAY (Right Section - FIXED WIDTH) */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        padding: '2px 5px',
        border: '2px inset white', // Sunken look
        height: '24px',
        marginLeft: '5px',
        backgroundColor: '#c0c0c0',
        minWidth: '80px', // Just wide enough for clock + icon
        justifyContent: 'space-between'
      }}>
        {/* Tiny Icons */}
        <div style={{ display: 'flex', marginRight: '8px' }}>
          <img src="https://win98icons.alexmeub.com/icons/png/loudspeaker_rays-0.png" alt="vol" style={{ width: '16px', height: '16px', marginRight: '2px' }} />
        </div>
        
        {/* Clock */}
        <span style={{ fontSize: '11px' }}>{formatTime(time)}</span>
      </div>

    </div>
  );
};

export default Taskbar;