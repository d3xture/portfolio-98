import React, { useState } from 'react';
import { icon } from '../data/fs';

// Start > Run... : opens apps, files and web addresses.
const RUN_HINTS = ['hidayah', 'resume', 'cmd', 'iexplore', 'winamp', 'paint', 'findustad', 'github.com/sourceHarris'];

const RunDialog = ({ onRun, onClose }) => {
  const [value, setValue] = useState('');
  const [error, setError] = useState('');
  const submit = (e) => {
    e.preventDefault();
    const ok = onRun(value.trim());
    if (ok) onClose(); else setError(`Cannot find '${value}'. Try one of the examples below.`);
  };
  return (
    <form onSubmit={submit} style={{ padding: 8, display: 'flex', flexDirection: 'column', gap: 8, fontSize: 12, height: '100%', boxSizing: 'border-box' }}>
      <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
        <img src={icon('application_hourglass-0')} alt="" style={{ width: 32, height: 32 }} />
        <p style={{ margin: 0 }}>Type the name of a program, folder, document, or Internet resource, and Windows will open it for you.</p>
      </div>
      <div className="field-row">
        <label htmlFor="run-input">Open:</label>
        <input id="run-input" value={value} onChange={(e) => { setValue(e.target.value); setError(''); }} autoFocus list="run-hints" style={{ flexGrow: 1 }} />
        <datalist id="run-hints">{RUN_HINTS.map((h) => <option key={h} value={h} />)}</datalist>
      </div>
      {error && <div style={{ color: '#800000' }}>{error}</div>}
      <div style={{ color: '#444' }}>Examples: {RUN_HINTS.slice(0, 6).join(', ')}</div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 6, marginTop: 'auto' }}>
        <button type="submit">OK</button>
        <button type="button" onClick={onClose}>Cancel</button>
      </div>
    </form>
  );
};

export default RunDialog;
