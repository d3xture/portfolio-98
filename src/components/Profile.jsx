import React from 'react';
import { PROFILE, SKILLS } from '../data/content';
import { icon } from '../data/fs';

// "My Computer" opens this: who Harris is, at a glance.
const Profile = ({ onAction }) => (
  <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'auto', fontSize: 12 }}>
    <div style={{ display: 'flex', gap: 14, alignItems: 'center', padding: '8px 6px' }}>
      <img src={icon('computer_explorer-4')} alt="" style={{ width: 48, height: 48 }} />
      <div>
        <div style={{ fontSize: 18, fontWeight: 'bold' }}>{PROFILE.name}</div>
        <div>{PROFILE.title} &middot; {PROFILE.location}</div>
      </div>
    </div>

    <fieldset style={{ margin: '4px 6px' }}>
      <legend>About</legend>
      <p style={{ margin: '4px 0', lineHeight: 1.5 }}>{PROFILE.about}</p>
    </fieldset>

    <fieldset style={{ margin: '4px 6px' }}>
      <legend>System</legend>
      <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: '4px 12px', padding: '4px 0' }}>
        <div style={{ fontWeight: 'bold' }}>Education</div><div>{PROFILE.education}</div>
        {SKILLS.slice(1, 4).map((s) => (
          <React.Fragment key={s.group}><div style={{ fontWeight: 'bold', whiteSpace: 'nowrap' }}>{s.group}</div><div>{s.items.join(', ')}</div></React.Fragment>
        ))}
        <div style={{ fontWeight: 'bold' }}>Certified</div><div>{PROFILE.certs.join('; ')}</div>
        <div style={{ fontWeight: 'bold' }}>Also</div><div>Colorist, founder of FilmHex</div>
      </div>
    </fieldset>

    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, padding: '8px 6px' }}>
      <button onClick={() => onAction('projects')}>My Projects</button>
      <button onClick={() => onAction('notepad')}>Resume.txt</button>
      <button onClick={() => onAction('hidayahApp')}>Run Hidayah.exe</button>
      <button onClick={() => onAction('explorer')}>Homepage</button>
      <button onClick={() => onAction('contact')}>Contact</button>
    </div>
  </div>
);

export default Profile;
