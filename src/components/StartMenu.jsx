import React, { useState } from 'react';

const SubMenu = ({ items, onAction, onClose }) => {
  return (
    <div style={{
      position: 'absolute',
      left: '100%', // Popped out to the right
      top: -4,      // Aligned slightly up
      width: '150px',
      backgroundColor: '#c0c0c0',
      border: '2px outset white',
      boxShadow: '2px 2px 5px rgba(0,0,0,0.5)',
      display: 'flex',
      flexDirection: 'column',
      zIndex: 10000
    }}>
      {items.map((item, i) => (
        <MenuItem key={i} item={item} onAction={onAction} onClose={onClose} />
      ))}
    </div>
  );
};

const MenuItem = ({ item, onAction, onClose }) => {
  const [isHovered, setIsHovered] = useState(false);

  const handleClick = () => {
    if (item.action) {
      onAction(item.action);
      onClose(); // Close the start menu
    }
  };

  return (
    <div 
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleClick}
      style={{
        padding: '4px 8px',
        display: 'flex',
        alignItems: 'center',
        backgroundColor: isHovered ? '#000080' : 'transparent',
        color: isHovered ? 'white' : 'black',
        cursor: 'default',
        position: 'relative'
      }}
    >
      <img src={item.icon} alt="" style={{ width: '20px', height: '20px', marginRight: '8px' }} />
      <span style={{ flexGrow: 1, fontSize: '12px' }}>{item.label}</span>
      
      {/* Arrow for Submenu */}
      {item.submenu && <span style={{ fontSize: '10px' }}>▶</span>}

      {/* Show Submenu on Hover */}
      {item.submenu && isHovered && (
        <SubMenu items={item.submenu} onAction={onAction} onClose={onClose} />
      )}
    </div>
  );
};

const StartMenu = ({ isOpen, onClose, onAction }) => {
  if (!isOpen) return null;

  // --- MENU DATA STRUCTURE ---
  const I = (n) => `icons/${n}.png`;
  const menuItems = [
    {
      label: 'Programs', icon: I('directory_open_cool-0'),
      submenu: [
        { label: 'Hidayah', icon: 'apps/hidayah/favicon.ico', action: 'hidayahApp' },
        { label: 'Internet Explorer', icon: I('msie1-2'), action: 'explorer' },
        { label: 'MS-DOS Prompt', icon: I('console_prompt-0'), action: 'terminal' },
        {
          label: 'Accessories', icon: I('directory_open_cool-0'),
          submenu: [
            { label: 'Notepad', icon: I('notepad-5'), action: 'notepad' },
            { label: 'Paint', icon: I('paint_file-2'), action: 'paint' },
            { label: 'Winamp', icon: I('cd_audio_cd-2'), action: 'winamp' },
          ],
        },
      ],
    },
    {
      label: 'Documents', icon: I('directory_open_file_mydocs-4'),
      submenu: [
        { label: 'My Projects', icon: I('directory_closed-4'), action: 'projects' },
        { label: 'Resume.txt', icon: I('notepad-5'), action: 'notepad' },
        { label: 'Hidayah README', icon: I('notepad-5'), action: 'doc:Hidayah' },
        { label: 'Findustad README', icon: I('notepad-5'), action: 'doc:Findustad' },
        { label: 'FilmHex', icon: I('directory_closed-4'), action: 'filmhex' },
      ],
    },
    {
      label: 'Settings', icon: I('settings_gear-0'),
      submenu: [
        { label: 'Display Properties', icon: I('display_properties-4'), action: 'display' },
        { label: 'System Properties', icon: I('chm-2'), action: 'system' },
      ],
    },
    { label: 'Find', icon: I('search_file-2'), action: 'find' },
    { label: 'Help', icon: I('help_book_big-0'), action: 'help' },
    { label: 'Run...', icon: I('application_hourglass-0'), action: 'run' },
    { isSeparator: true },
    { label: 'Log Off Harris...', icon: I('key_win-4'), action: 'logoff' },
    { label: 'Shut Down...', icon: I('shut_down_cool-5'), action: 'shutdown' },
  ];

  return (
    <div style={{
      position: 'fixed',
      bottom: '32px',
      left: '2px',
      width: '200px',
      backgroundColor: '#c0c0c0',
      border: '2px outset white',
      boxShadow: '4px 4px 10px rgba(0,0,0,0.5)',
      display: 'flex',
      zIndex: 99999
    }} onClick={(e) => e.stopPropagation()}>
      
      {/* SIDE BAR (Windows 98 Vertical Text) */}
      <div style={{
        width: '25px',
        background: 'linear-gradient(to bottom, #000080, #0000FF)',
        display: 'flex',
        alignItems: 'end',
        justifyContent: 'center',
        paddingBottom: '10px'
      }}>
        <span style={{
          writingMode: 'vertical-rl',
          transform: 'rotate(180deg)',
          color: 'white',
          fontWeight: 'bold',
          fontSize: '16px',
          fontFamily: 'Arial'
        }}>
          Harris <b style={{fontWeight:'normal'}}>98</b>
        </span>
      </div>

      {/* MENU ITEMS */}
      <div style={{ flexGrow: 1, padding: '2px' }}>
        {menuItems.map((item, index) => (
          item.isSeparator ? 
            <div key={index} style={{ height: '1px', backgroundColor: 'gray', margin: '4px 2px', borderBottom: '1px solid white' }} /> :
            <MenuItem key={index} item={item} onAction={onAction} onClose={onClose} />
        ))}
      </div>
    </div>
  );
};

export default StartMenu;