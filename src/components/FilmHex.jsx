import React from 'react';

// Side identity: colour grading.
const FilmHex = () => (
  <div style={{ padding: 8, fontSize: 12, lineHeight: 1.5, overflow: 'auto', height: '100%' }}>
    <div style={{ fontSize: 16, fontWeight: 'bold', marginBottom: 6 }}>FilmHex</div>
    <p style={{ margin: '0 0 8px' }}>
      Outside of software, I'm a professional colorist and the founder of FilmHex,
      a colour grading brand.
    </p>
    <ul style={{ margin: '0 0 8px', paddingLeft: 18 }}>
      <li>Manual, node-based grading in DaVinci Resolve</li>
      <li>Teaching colour grading to beginners on YouTube</li>
    </ul>
    <button onClick={() => window.open('https://filmhex.com', '_blank', 'noopener,noreferrer')}>
      Visit filmhex.com
    </button>
  </div>
);

export default FilmHex;
