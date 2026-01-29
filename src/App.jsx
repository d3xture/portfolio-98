import React, { useState } from 'react';
import Window from './components/Window';
import Taskbar from './components/Taskbar';
import StartMenu from './components/StartMenu';
import DesktopIcon from './components/DesktopIcon';
import BootSequence from './components/BootSequence';
import Terminal from './components/Terminal';
import Paint from './components/Paint';
import Notepad from './components/Notepad';
import SystemProperties from './components/SystemProperties';
import Explorer from './components/Explorer';
import Winamp from './components/Winamp';
import BSOD from './components/BSOD';
import Clippy from './components/Clippy'; // Make sure this is imported!

function App() {
  const [isBooted, setIsBooted] = useState(false);
  const [showBSOD, setShowBSOD] = useState(false);

  // --- WINDOW STATE ---
  const [windows, setWindows] = useState({
    about:    { id: 'about', title: 'Welcome', isOpen: true, isMinimized: false, zIndex: 1 },
    projects: { id: 'projects', title: 'My Projects', isOpen: false, isMinimized: false, zIndex: 0 },
    contact:  { id: 'contact', title: 'Contact', isOpen: false, isMinimized: false, zIndex: 0 },
    terminal: { id: 'terminal', title: 'MS-DOS Prompt', isOpen: false, isMinimized: false, zIndex: 0 },
    paint:    { id: 'paint', title: 'untitled - Paint', isOpen: false, isMinimized: false, zIndex: 0 },
    notepad:  { id: 'notepad', title: 'Resume.txt - Notepad', isOpen: false, isMinimized: false, zIndex: 0 },
    system:   { id: 'system', title: 'System Properties', isOpen: false, isMinimized: false, zIndex: 0 },
    explorer: { id: 'explorer', title: 'Internet Explorer', isOpen: false, isMinimized: false, zIndex: 0 },
    winamp:   { id: 'winamp', title: 'Winamp', isOpen: false, isMinimized: false, zIndex: 0 },
  });

  const [startMenuOpen, setStartMenuOpen] = useState(false);

  // --- HANDLERS ---
  const focusWindow = (key) => {
    const highestZ = Math.max(...Object.values(windows).map(w => w.zIndex));
    setWindows(prev => ({
      ...prev,
      [key]: { ...prev[key], zIndex: highestZ + 1, isMinimized: false }
    }));
  };

  const toggleWindow = (key, open) => {
    setWindows(prev => ({
      ...prev,
      [key]: { ...prev[key], isOpen: open, isMinimized: false }
    }));
    if (open) focusWindow(key);
  };

  const minimizeWindow = (key) => {
    setWindows(prev => ({
      ...prev,
      [key]: { ...prev[key], isMinimized: true }
    }));
  };

  const handleTaskbarClick = (key) => {
    const win = windows[key];
    if (win.isMinimized || win.zIndex !== Math.max(...Object.values(windows).map(w => w.zIndex))) {
      focusWindow(key);
    } else {
      minimizeWindow(key);
    }
  };

  return (
    <div className="App" style={{ height: '100vh', width: '100vw', overflow: 'hidden' }} onClick={() => setStartMenuOpen(false)}>
      
      {/* 1. BSOD OVERLAY (Highest Priority) */}
      {showBSOD && <BSOD onRestart={() => setShowBSOD(false)} />}

      {/* 2. BOOT SEQUENCE */}
      {/* If NOT booted and NO BSOD, show Boot Sequence */}
      {!isBooted && !showBSOD ? (
        <BootSequence onComplete={() => setIsBooted(true)} />
      ) : (
        /* 3. DESKTOP ENVIRONMENT (Only renders AFTER boot) */
        !showBSOD && (
          <>
            {/* DESKTOP ICONS */}
            <DesktopIcon label="My Computer" icon="https://win98icons.alexmeub.com/icons/png/computer_explorer-4.png" startPosition={{x: 20, y: 20}} onClick={(e) => { e.stopPropagation(); toggleWindow('about', true); }} />
            <DesktopIcon label="My Work" icon="https://win98icons.alexmeub.com/icons/png/directory_open_file_mydocs-4.png" startPosition={{x: 20, y: 120}} onClick={(e) => { e.stopPropagation(); toggleWindow('projects', true); }} />
            <DesktopIcon label="Contact Me" icon="https://win98icons.alexmeub.com/icons/png/envelope_closed-0.png" startPosition={{x: 20, y: 220}} onClick={(e) => { e.stopPropagation(); toggleWindow('contact', true); }} />
            
            <DesktopIcon label="MS-DOS" icon="https://win98icons.alexmeub.com/icons/png/console_prompt-0.png" startPosition={{x: 120, y: 20}} onClick={(e) => { e.stopPropagation(); toggleWindow('terminal', true); }} />
            <DesktopIcon label="Paint" icon="https://win98icons.alexmeub.com/icons/png/paint_file-2.png" startPosition={{x: 120, y: 120}} onClick={(e) => { e.stopPropagation(); toggleWindow('paint', true); }} />
            <DesktopIcon label="Resume.txt" icon="https://win98icons.alexmeub.com/icons/png/notepad-5.png" startPosition={{x: 120, y: 220}} onClick={(e) => { e.stopPropagation(); toggleWindow('notepad', true); }} />

            <DesktopIcon label="System Skills" icon="https://win98icons.alexmeub.com/icons/png/chm-2.png" startPosition={{x: 220, y: 20}} onClick={(e) => { e.stopPropagation(); toggleWindow('system', true); }} />
            <DesktopIcon label="Internet" icon="https://win98icons.alexmeub.com/icons/png/msie1-2.png" startPosition={{x: 220, y: 120}} onClick={(e) => { e.stopPropagation(); toggleWindow('explorer', true); }} />
            <DesktopIcon label="Winamp" icon="https://win98icons.alexmeub.com/icons/png/cd_audio_cd-2.png" startPosition={{x: 220, y: 220}} onClick={(e) => { e.stopPropagation(); toggleWindow('winamp', true); }} />
            
            <DesktopIcon label="Do Not Click" icon="https://win98icons.alexmeub.com/icons/png/msg_error-0.png" startPosition={{x: 320, y: 20}} onClick={(e) => { e.stopPropagation(); setShowBSOD(true); }} />

            {/* WINDOWS */}
            <Window {...windows.about} onClose={() => toggleWindow('about', false)} onMinimize={() => minimizeWindow('about')} onFocus={() => focusWindow('about')} initialWidth={350} initialHeight={250}>
              <p>Welcome to Harris's Portfolio.</p>
              <p>I am a CS Student & AI Developer.</p>
            </Window>
            <Window {...windows.projects} onClose={() => toggleWindow('projects', false)} onMinimize={() => minimizeWindow('projects')} onFocus={() => focusWindow('projects')} initialWidth={350} initialHeight={300}>
              <ul><li>Hidayah (AI Islamic App)</li><li>Windows 98 Portfolio</li></ul>
            </Window>
            <Window {...windows.contact} onClose={() => toggleWindow('contact', false)} onMinimize={() => minimizeWindow('contact')} onFocus={() => focusWindow('contact')} initialWidth={300} initialHeight={200}>
              <p>Email me at: harris@example.com</p>
            </Window>
            <Window {...windows.terminal} onClose={() => toggleWindow('terminal', false)} onMinimize={() => minimizeWindow('terminal')} onFocus={() => focusWindow('terminal')} initialWidth={500} initialHeight={340}>
              <Terminal />
            </Window>
            <Window {...windows.paint} onClose={() => toggleWindow('paint', false)} onMinimize={() => minimizeWindow('paint')} onFocus={() => focusWindow('paint')} initialWidth={600} initialHeight={450}>
              <Paint />
            </Window>
            <Window {...windows.notepad} onClose={() => toggleWindow('notepad', false)} onMinimize={() => minimizeWindow('notepad')} onFocus={() => focusWindow('notepad')} initialWidth={400} initialHeight={500}>
              <Notepad />
            </Window>
            <Window {...windows.system} onClose={() => toggleWindow('system', false)} onMinimize={() => minimizeWindow('system')} onFocus={() => focusWindow('system')} initialWidth={400} initialHeight={450}>
              <SystemProperties />
            </Window>
            <Window {...windows.explorer} onClose={() => toggleWindow('explorer', false)} onMinimize={() => minimizeWindow('explorer')} onFocus={() => focusWindow('explorer')} initialWidth={600} initialHeight={500}>
              <Explorer />
            </Window>
            <Window {...windows.winamp} onClose={() => toggleWindow('winamp', false)} onMinimize={() => minimizeWindow('winamp')} onFocus={() => focusWindow('winamp')} initialWidth={300} initialHeight={400}>
              <Winamp />
            </Window>

            {/* CLIPPY (HERE HE IS!) */}
            <Clippy windows={windows} />

            {/* TASKBAR */}
            <div onClick={(e) => e.stopPropagation()}>
              <StartMenu isOpen={startMenuOpen} onClose={() => setStartMenuOpen(false)} onOpenWindow={(key) => toggleWindow(key, true)} />
              <Taskbar windows={Object.values(windows).filter(w => w.isOpen)} onToggle={handleTaskbarClick} onStartClick={() => setStartMenuOpen(!startMenuOpen)} startMenuOpen={startMenuOpen} />
            </div>
          </>
        )
      )}
    </div>
  );
}

export default App;