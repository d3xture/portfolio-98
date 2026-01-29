import React, { useState, useEffect } from 'react';

const Clippy = ({ windows }) => {
  const [text, setText] = useState("Hi! I'm Clippy, your portfolio assistant.");
  const [isVisible, setIsVisible] = useState(true);

  // React to Window Changes
  useEffect(() => {
    if (windows.notepad.isOpen) {
      setText("It looks like you're reading a Resume. Would you like to hire Harris?");
    } else if (windows.paint.isOpen) {
      setText("It looks like you're making art. Don't forget to save!");
    } else if (windows.terminal.isOpen) {
      setText("Be careful! Don't delete the C: drive.");
    } else if (windows.system && windows.system.isOpen) {
      setText("Checking system specs... Yep, you're running on pure talent.");
    } else {
       const idle = setTimeout(() => {
           setText("Need help? Click 'Start' to explore.");
       }, 5000);
       return () => clearTimeout(idle);
    }
  }, [windows]);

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