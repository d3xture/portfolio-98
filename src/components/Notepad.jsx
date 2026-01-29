import React from 'react';

const Notepad = () => {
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
          whiteSpace: 'pre' // Keeps formatting
        }}
        defaultValue={`
HARRIS - COLORIST & VIDEO EDITOR
================================
Location: Kohat, Pakistan
Education: CS Student @ KUST

SUMMARY
-------
Passionate video editor and colorist specializing in 
commercials, music videos, and cinematic content. 
Currently pursuing a CS degree with a focus on AI 
and Computer Security.

SKILLS
------
- Video Editing (DaVinci Resolve, Premiere Pro)
- Color Grading (Color Space Transform, LUTs)
- Programming (React, Python, C++)
- Network Security

PROJECTS
--------
1. "Hidayah" - AI Islamic App (Final Year Project)
2. Windows 98 Portfolio (React + Vite)
3. University Term Projects

CONTACT
-------
Email: harris@example.com
        `.trim()}
      />
    </div>
  );
};

export default Notepad;