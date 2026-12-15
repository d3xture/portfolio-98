import React from 'react';

import { LINKS as L } from '../data/content';

const LINKS = [
  { label: 'GitHub', href: L.github, text: 'github.com/sourceHarris' },
  { label: 'LinkedIn', href: L.linkedin, text: 'linkedin.com/in/sourceharris' },
  { label: 'FilmHex', href: L.filmhex, text: 'filmhex.com' },
];

const Contact = () => (
  <div style={{ padding: 8, fontSize: 12 }}>
    <p style={{ marginTop: 0 }}>Find me here:</p>
    <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '6px 12px' }}>
      {LINKS.map((l) => (
        <React.Fragment key={l.label}>
          <div style={{ fontWeight: 'bold' }}>{l.label}</div>
          <a href={l.href} target="_blank" rel="noreferrer">{l.text}</a>
        </React.Fragment>
      ))}
    </div>
  </div>
);

export default Contact;
