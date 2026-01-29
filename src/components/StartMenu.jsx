import React, { useState } from 'react';

const SubMenu = ({ items, onOpenWindow, onClose }) => {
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
        <MenuItem key={i} item={item} onOpenWindow={onOpenWindow} onClose={onClose} />
      ))}
    </div>
  );
};

const MenuItem = ({ item, onOpenWindow, onClose }) => {
  const [isHovered, setIsHovered] = useState(false);

  const handleClick = () => {
    if (item.action) {
      onOpenWindow(item.action);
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
        <SubMenu items={item.submenu} onOpenWindow={onOpenWindow} onClose={onClose} />
      )}
    </div>
  );
};

const StartMenu = ({ isOpen, onClose, onOpenWindow }) => {
  if (!isOpen) return null;

  // --- MENU DATA STRUCTURE ---
  const menuItems = [
    { 
      label: 'Programs', 
      icon: 'https://win98icons.alexmeub.com/icons/png/programs-0.png',
      submenu: [
        { 
          label: 'Accessories', 
          icon: 'https://win98icons.alexmeub.com/icons/png/directory_open-0.png',
          submenu: [
            { label: 'Paint', icon: 'https://win98icons.alexmeub.com/icons/png/paint_file-2.png', action: 'paint' },
            { label: 'Notepad', icon: 'https://win98icons.alexmeub.com/icons/png/notepad-5.png', action: 'notepad' },
            { label: 'Winamp', icon: 'https://win98icons.alexmeub.com/icons/png/cd_audio_cd-2.png', action: 'winamp' },
          ]
        },
        { label: 'MS-DOS Prompt', icon: 'https://win98icons.alexmeub.com/icons/png/console_prompt-0.png', action: 'terminal' },
        { label: 'Internet Explorer', icon: 'https://win98icons.alexmeub.com/icons/png/msie1-2.png', action: 'explorer' },
      ]
    },
    { 
      label: 'Documents', 
      icon: 'https://win98icons.alexmeub.com/icons/png/directory_open_file_mydocs-4.png', 
      submenu: [
        { label: 'My Projects', icon: 'https://win98icons.alexmeub.com/icons/png/directory_open_file_mydocs-4.png', action: 'projects' },
        { label: 'Resume.txt', icon: 'https://win98icons.alexmeub.com/icons/png/notepad-5.png', action: 'notepad' },
      ]
    },
    { 
      label: 'Settings', 
      icon: 'https://win98icons.alexmeub.com/icons/png/settings_gear-0.png',
      submenu: [
         { label: 'System Properties', icon: 'https://win98icons.alexmeub.com/icons/png/chm-2.png', action: 'system' }
      ]
    },
    { label: 'Find', icon: 'https://win98icons.alexmeub.com/icons/png/search_file-2.png' },
    { label: 'Help', icon: 'https://win98icons.alexmeub.com/icons/png/help_book_big-0.png', action: 'about' },
    { label: 'Run...', icon: 'https://win98icons.alexmeub.com/icons/png/application_hourglass-0.png' },
    { isSeparator: true },
    { label: 'Log Off Harris...', icon: 'https://win98icons.alexmeub.com/icons/png/key_win-4.png' },
    { label: 'Shut Down...', icon: 'https://win98icons.alexmeub.com/icons/png/shut_down_cool-5.png' },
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
            <MenuItem key={index} item={item} onOpenWindow={onOpenWindow} onClose={onClose} />
        ))}
      </div>
    </div>
  );
};

export default StartMenu;