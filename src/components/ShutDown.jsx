import React, { useState } from 'react';
import { icon } from '../data/fs';

export const ShutDownDialog = ({ onChoose, onClose }) => {
  const [choice, setChoice] = useState('shutdown');
  return (
    <div style={{ padding: 8, fontSize: 12, display: 'flex', flexDirection: 'column', gap: 10, height: '100%', boxSizing: 'border-box' }}>
      <div style={{ display: 'flex', gap: 12 }}>
        <img src={icon('shut_down_normal-4')} alt="" style={{ width: 32, height: 32 }} />
        <div>
          <p style={{ margin: '0 0 6px' }}>What do you want the computer to do?</p>
          {[['shutdown', 'Shut down'], ['restart', 'Restart'], ['logoff', 'Log off Harris']].map(([v, l]) => (
            <div className="field-row" key={v}>
              <input id={'sd-' + v} type="radio" name="sd" checked={choice === v} onChange={() => setChoice(v)} />
              <label htmlFor={'sd-' + v}>{l}</label>
            </div>
          ))}
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 6, marginTop: 'auto' }}>
        <button onClick={() => onChoose(choice)}>OK</button>
        <button onClick={onClose}>Cancel</button>
      </div>
    </div>
  );
};

export const SafeToTurnOff = ({ onPowerOn }) => (
  <div onClick={onPowerOn} style={{ position: 'fixed', inset: 0, background: '#000', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 200000, cursor: 'pointer' }}>
    <div style={{ textAlign: 'center' }}>
      <p style={{ color: '#ff8c00', fontFamily: 'Arial, sans-serif', fontSize: 26, margin: 0 }}>It's now safe to turn off<br />your computer.</p>
      <p style={{ color: '#666', fontFamily: "'Courier New', monospace", fontSize: 13, marginTop: 30 }}>Click anywhere to turn it back on</p>
    </div>
  </div>
);
