import React from 'react';

const Winamp = () => {
  return (
    <div style={{ 
      backgroundColor: '#202020', 
      color: '#00FF00', 
      padding: '10px', 
      fontFamily: 'monospace',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between'
    }}>
      {/* Title Bar Simulation */}
      <div style={{ border: '1px solid #404040', padding: '2px', fontSize: '10px', marginBottom: '10px' }}>
        WINAMP 1.91
      </div>

      {/* Visualizer Placeholder */}
      <div style={{ 
        height: '40px', 
        backgroundColor: '#000', 
        border: '1px solid #505050',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        Running: lofi_study_beat.mp3
      </div>

      {/* Controls */}
      <div style={{ display: 'flex', gap: '5px', marginTop: '10px' }}>
        <button style={{ fontSize: '10px' }}>PREV</button>
        <button style={{ fontSize: '10px' }}>PLAY</button>
        <button style={{ fontSize: '10px' }}>PAUSE</button>
        <button style={{ fontSize: '10px' }}>STOP</button>
        <button style={{ fontSize: '10px' }}>NEXT</button>
      </div>
      
      <div style={{ fontSize: '10px', marginTop: '10px' }}>
        1. Harris - Intro.mp3<br/>
        2. Coding Mode - Lofi
      </div>
    </div>
  );
};

export default Winamp;