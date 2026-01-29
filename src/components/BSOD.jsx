import React, { useEffect } from 'react';

const BSOD = ({ onRestart }) => {
  // Allow clicking anywhere to "restart"
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Pressing any key also restarts
      onRestart();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onRestart]);

  return (
    <div 
      onClick={onRestart}
      style={{
        position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
        backgroundColor: '#0000AA', // Classic BSOD Blue
        color: 'white',
        fontFamily: "'Courier New', monospace",
        fontSize: '20px',
        fontWeight: 'bold',
        zIndex: 999999, // On top of everything
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'none' // Hide cursor for immersion
      }}
    >
      <div style={{ width: '80%' }}>
        <p style={{ textAlign: 'center', backgroundColor: '#AAAAAA', color: '#0000AA', marginBottom: '40px' }}>
          Windows
        </p>
        <p>A fatal exception 0E has occurred at 0028:C0011E36 in VXD VMM(01) + 00010E36. The current application will be terminated.</p>
        <br/>
        <p>* Press any key to terminate the current application.</p>
        <p>* Press CTRL+ALT+DEL again to restart your computer. You will lose any unsaved information in all applications.</p>
        <br/>
        <p style={{ textAlign: 'center' }}>Press any key to continue _</p>
      </div>
    </div>
  );
};

export default BSOD;