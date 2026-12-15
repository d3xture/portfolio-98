import React from 'react';
import { RESUME } from '../data/content';

const Notepad = ({ text = RESUME, readOnly = false }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', backgroundColor: 'white' }}>
      {/* Notepad Menu Bar */}
      <div style={{ display: 'flex', gap: '10px', padding: '2px 5px', borderBottom: '1px solid gray', fontSize: '12px' }}>
        <span>File</span>
        <span>Edit</span>
        <span>Search</span>
        <span>Help</span>
      </div>

      {/* The Text Area */}
      <textarea
        style={{
          flexGrow: 1,
          border: 'none',
          resize: 'none',
          padding: '5px',
          fontFamily: "'Courier New', monospace",
          fontSize: '14px',
          outline: 'none',
          color: '#000',
          backgroundColor: '#fff',
          whiteSpace: 'pre' // Keeps formatting
        }}
        defaultValue={text.trim()}
        readOnly={readOnly}
        spellCheck={false}
      />
    </div>
  );
};

export default Notepad;