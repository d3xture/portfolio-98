import React, { useMemo, useState } from 'react';
import { flatten, icon } from '../data/fs';

// Start > Find: searches file names and the text inside them.
const FindDialog = ({ onOpen }) => {
  const [q, setQ] = useState('');
  const all = useMemo(() => flatten().filter((i) => i.path !== 'C:'), []);
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const hits = words.length ? all.filter((i) => words.every((w) => (i.name + ' ' + (i.text || '') + ' ' + (i.href || '')).toLowerCase().includes(w))) : [];
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: 6, padding: 4, boxSizing: 'border-box', fontSize: 12 }}>
      <div className="field-row">
        <label htmlFor="find-q">Containing text:</label>
        <input id="find-q" value={q} onChange={(e) => setQ(e.target.value)} autoFocus placeholder="e.g. tensorflow, roman urdu, quran" style={{ flexGrow: 1 }} />
      </div>
      <div style={{ flexGrow: 1, background: '#fff', boxShadow: 'inset -1px -1px #fff, inset 1px 1px #0a0a0a, inset -2px -2px #dfdfdf, inset 2px 2px #808080', overflow: 'auto', padding: 2 }}>
        {hits.map((i) => (
          <div key={i.path} className="menu-row" onDoubleClick={() => onOpen(i)} onKeyDown={(e) => e.key === 'Enter' && onOpen(i)} tabIndex={0}
            style={{ display: 'flex', gap: 6, alignItems: 'center', padding: '2px 4px', cursor: 'pointer' }}>
            <img src={i.type === 'folder' ? icon('directory_closed-4') : i.icon} alt="" style={{ width: 16, height: 16 }} />
            <span style={{ minWidth: 140 }}>{i.name}</span>
            <span style={{ color: '#555' }}>{i.path.split('\\').slice(0, -1).join('\\')}</span>
          </div>
        ))}
        {words.length > 0 && hits.length === 0 && <div style={{ padding: 6, color: '#555' }}>No files found.</div>}
      </div>
      <div className="status-bar"><p className="status-bar-field">{words.length ? `${hits.length} file(s) found - double-click to open` : 'Type to search every file on this computer'}</p></div>
    </div>
  );
};

export default FindDialog;
