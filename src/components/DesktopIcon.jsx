import React, { useRef } from 'react';
import Draggable from 'react-draggable';

const DesktopIcon = ({ icon, label, onClick, startPosition }) => {
  const nodeRef = useRef(null);

  return (
    <Draggable 
      nodeRef={nodeRef} 
      grid={[80, 80]} // Snaps to a grid like real Windows
      defaultPosition={startPosition} // {x: 0, y: 0}
    >
      <div 
        ref={nodeRef}
        className="desktop-icon" 
        onClick={onClick}
        style={{
          width: '70px',
          textAlign: 'center',
          color: 'white',
          position: 'absolute', // Critical for dragging
          cursor: 'pointer',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          padding: '5px'
        }}
      >
        <img 
          src={icon} 
          alt={label} 
          style={{ width: '32px', height: '32px', marginBottom: '5px' }}
          draggable="false" // Prevents the browser's native ghost image
        />
        <p style={{ 
          margin: 0, 
          textShadow: '1px 1px #000', 
          fontFamily: "'Pixelated MS Sans Serif', Arial",
          fontSize: '11px'
        }}>
          {label}
        </p>
      </div>
    </Draggable>
  );
};

export default DesktopIcon;