import React from 'react';
import { WALLPAPERS } from '../data/settings';

// Start > Settings > Display Properties: wallpaper and screensaver.

const DisplayProperties = ({ settings, onChange, onClose }) => (
  <div style={{ padding: 8, fontSize: 12, display: 'flex', flexDirection: 'column', gap: 8, height: '100%', boxSizing: 'border-box' }}>
    <div style={{ margin: '0 auto', width: 180, height: 120, border: '10px solid #c0c0c0', borderBottomWidth: 18, boxShadow: 'inset 1px 1px #0a0a0a, 1px 1px 0 #808080', background: WALLPAPERS[settings.wallpaper].css }} />
    <fieldset>
      <legend>Wallpaper</legend>
      {Object.entries(WALLPAPERS).map(([k, w]) => (
        <div className="field-row" key={k}>
          <input id={'wp-' + k} type="radio" name="wp" checked={settings.wallpaper === k} onChange={() => onChange({ ...settings, wallpaper: k })} />
          <label htmlFor={'wp-' + k}>{w.name}</label>
        </div>
      ))}
    </fieldset>
    <fieldset>
      <legend>Screen Saver</legend>
      <div className="field-row">
        <input id="ss-on" type="checkbox" checked={settings.screensaver} onChange={(e) => onChange({ ...settings, screensaver: e.target.checked })} />
        <label htmlFor="ss-on">Starfield after 1 minute idle</label>
      </div>
    </fieldset>
    <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 'auto' }}>
      <button onClick={onClose}>OK</button>
    </div>
  </div>
);

export default DisplayProperties;
