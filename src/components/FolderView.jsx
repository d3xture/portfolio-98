import React, { useState } from 'react';

// Phones and tablets: one tap opens, since double-tap isn't reliable there.
const TOUCH = () => typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;
import { icon } from '../data/fs';

const SUNKEN = 'inset -1px -1px #fff, inset 1px 1px #0a0a0a, inset -2px -2px #dfdfdf, inset 2px 2px #808080';

// A Windows 98 Explorer-style folder browser. onOpen(item) handles docs, apps and links.
const FolderView = ({ root, onOpen }) => {
  const [path, setPath] = useState([root]);
  const [selected, setSelected] = useState(null);
  const current = path[path.length - 1];

  const open = (item) => {
    if (item.type === 'folder') {
      setPath([...path, item]);
      setSelected(null);
    } else {
      onOpen(item);
    }
  };

  const goUp = () => {
    if (path.length > 1) {
      setPath(path.slice(0, -1));
      setSelected(null);
    }
  };

  const address = 'C:\\' + path.map((p) => p.name).join('\\');
  const sel = current.children.find((c) => c.name === selected);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ display: 'flex', gap: 4, padding: 3, alignItems: 'center' }}>
        <button onClick={goUp} disabled={path.length === 1} style={{ minWidth: 'auto', display: 'flex', alignItems: 'center', gap: 4 }}>
          <img src={icon('directory_open_cool-0')} alt="" style={{ width: 16, height: 16 }} /> Up
        </button>
        <span style={{ fontSize: 11, marginLeft: 6 }}>Address</span>
        <input readOnly value={address} style={{ flexGrow: 1 }} aria-label="Address" />
      </div>

      <div
        style={{
          flexGrow: 1, background: 'white', boxShadow: SUNKEN, padding: 10,
          display: 'flex', flexWrap: 'wrap', alignContent: 'flex-start', gap: 10, overflow: 'auto',
        }}
        onClick={() => setSelected(null)}
      >
        {current.children.map((item) => {
          const isSel = selected === item.name;
          return (
            <button
              key={item.name}
              className="folder-item"
              title={item.type === 'link' ? item.href : 'Double-click to open'}
              onClick={(e) => { e.stopPropagation(); setSelected(item.name); if (TOUCH()) open(item); }}
              onDoubleClick={(e) => { e.stopPropagation(); open(item); }}
              onKeyDown={(e) => { if (e.key === 'Enter') open(item); }}
              style={{
                width: 80, minWidth: 80, minHeight: 0, padding: 2,
                display: 'flex', flexDirection: 'column', alignItems: 'center',
                background: 'none', border: 'none', boxShadow: 'none', cursor: 'pointer',
              }}
            >
              <img src={item.type === 'folder' ? icon('directory_closed-4') : item.icon} alt="" style={{ width: 32, height: 32 }} draggable="false" />
              <span style={{
                fontSize: 11, marginTop: 4, padding: '0 2px', textAlign: 'center', wordBreak: 'break-word',
                background: isSel ? '#000080' : 'transparent', color: isSel ? 'white' : 'black',
                outline: isSel ? '1px dotted #808080' : 'none',
              }}>
                {item.name}
              </span>
            </button>
          );
        })}
      </div>

      <div className="status-bar" style={{ marginTop: 2 }}>
        <p className="status-bar-field">{current.children.length} object(s)</p>
        <p className="status-bar-field">
          {sel ? (sel.type === 'link' ? sel.href.replace(/^https?:\/\//, '') : sel.type === 'folder' ? 'File Folder' : sel.type === 'app' ? 'Application' : 'Text Document') : 'Double-click to open'}
        </p>
      </div>
    </div>
  );
};

export default FolderView;
