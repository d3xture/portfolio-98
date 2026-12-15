import React, { useCallback, useEffect, useState } from 'react';
import Window from './components/Window';
import Taskbar from './components/Taskbar';
import StartMenu from './components/StartMenu';
import DesktopIcon from './components/DesktopIcon';
import BootSequence from './components/BootSequence';
import LoginScreen from './components/LoginScreen';
import Terminal from './components/Terminal';
import Paint from './components/Paint';
import Notepad from './components/Notepad';
import SystemProperties from './components/SystemProperties';
import InternetExplorer from './components/InternetExplorer';
import Winamp from './components/Winamp';
import BSOD from './components/BSOD';
import Clippy from './components/Clippy';
import Profile from './components/Profile';
import FolderView from './components/FolderView';
import PhoneEmulator from './components/PhoneEmulator';
import Contact from './components/Contact';
import Screensaver from './components/Screensaver';
import RunDialog from './components/RunDialog';
import FindDialog from './components/FindDialog';
import DisplayProperties from './components/DisplayProperties';
import { ShutDownDialog, SafeToTurnOff } from './components/ShutDown';
import { WALLPAPERS } from './data/settings';
import { RESUME, LINKS } from './data/content';
import { PROJECTS, FILMHEX, RECYCLE_BIN, flatten, icon, HIDAYAH_ICON } from './data/fs';

const HIDAYAH_SRC = `${import.meta.env.BASE_URL}apps/hidayah/`;
const vh = () => (typeof window !== 'undefined' ? window.innerHeight : 860);

// Every window: title, taskbar icon, starting size and position.
const WINDOWS = {
  about:      { title: 'My Computer - Harris', icon: icon('computer_explorer-4'), w: 440, h: 430, x: 330, y: 20 },
  projects:   { title: 'My Projects', icon: icon('directory_open_file_mydocs-4'), w: 470, h: 320, x: 340, y: 30 },
  filmhex:    { title: 'FilmHex', icon: icon('directory_closed-4'), w: 380, h: 260, x: 380, y: 80 },
  recycle:    { title: 'Recycle Bin', icon: icon('recycle_bin_full-4'), w: 420, h: 260, x: 360, y: 120 },
  viewer:     { title: 'README.txt - Notepad', icon: icon('notepad-5'), w: 500, h: 520, x: 830, y: 30 },
  notepad:    { title: 'Resume.txt - Notepad', icon: icon('notepad-5'), w: 450, h: 540, x: 780, y: 20 },
  hidayahApp: { title: 'Hidayah.exe - Mobile Emulator', icon: HIDAYAH_ICON, w: 420, h: () => Math.min(860, vh() - 50), x: 560, y: 10 },
  explorer:   { title: 'Harris Home Page - Microsoft Internet Explorer', icon: icon('msie1-2'), w: 740, h: 560, x: 380, y: 30 },
  terminal:   { title: 'MS-DOS Prompt', icon: icon('console_prompt-0'), w: 580, h: 370, x: 400, y: 110 },
  paint:      { title: 'untitled - Paint', icon: icon('paint_file-2'), w: 600, h: 450, x: 380, y: 80 },
  winamp:     { title: 'Winamp', icon: icon('cd_audio_cd-2'), w: 320, h: 330, x: 720, y: 140 },
  system:     { title: 'System Properties', icon: icon('chm-2'), w: 420, h: 460, x: 450, y: 40 },
  contact:    { title: 'Contact', icon: icon('envelope_closed-0'), w: 340, h: 200, x: 420, y: 180 },
  run:        { title: 'Run', icon: icon('application_hourglass-0'), w: 400, h: 230, x: 10, y: () => vh() - 290 },
  find:       { title: 'Find: All Files', icon: icon('search_file-2'), w: 500, h: 340, x: 360, y: 60 },
  display:    { title: 'Display Properties', icon: icon('display_properties-4'), w: 320, h: 450, x: 420, y: 40 },
  shutdown:   { title: 'Shut Down Windows', icon: icon('shut_down_normal-4'), w: 340, h: 210, x: 420, y: 200 },
};
const value = (v) => (typeof v === 'function' ? v() : v);
const initialWindows = () => Object.fromEntries(Object.entries(WINDOWS).map(([id, w]) => [
  id, { id, title: w.title, icon: w.icon, isOpen: id === 'about', isMinimized: false, zIndex: id === 'about' ? 1 : 0 },
]));

const loadSettings = () => {
  try { return { wallpaper: 'teal', screensaver: true, ...JSON.parse(localStorage.getItem('h98_settings') || '{}') }; }
  catch { return { wallpaper: 'teal', screensaver: true }; }
};

const ALL = flatten();
const readme = (folder) => ALL.find((i) => i.path === `C:\\My Projects\\${folder}\\README.txt`);
const HELP = ALL.find((i) => i.name === 'Help.txt');

function App() {
  // A refresh in the same tab goes straight to the desktop.
  const [phase, setPhase] = useState(() => {
    try { if (sessionStorage.getItem('h98_booted')) return { name: 'desktop' }; } catch { /* private mode */ }
    return { name: 'boot', startAt: 'off' };
  }); // boot | desktop | login | off
  const [showBSOD, setShowBSOD] = useState(false);
  const [windows, setWindows] = useState(initialWindows);
  const [startMenuOpen, setStartMenuOpen] = useState(false);
  const [doc, setDoc] = useState(HELP);
  const [ie, setIe] = useState({ url: undefined, n: 0 });
  const [settings, setSettings] = useState(loadSettings);
  const [saver, setSaver] = useState(false);

  useEffect(() => { try { localStorage.setItem('h98_settings', JSON.stringify(settings)); } catch { /* private mode */ } }, [settings]);

  // --- WINDOW HANDLERS ---
  const focusWindow = useCallback((key) => {
    setWindows((prev) => {
      const top = Math.max(...Object.values(prev).map((w) => w.zIndex));
      return { ...prev, [key]: { ...prev[key], zIndex: top + 1, isMinimized: false } };
    });
  }, []);
  const openWindow = useCallback((key, patch = {}) => {
    setWindows((prev) => {
      const top = Math.max(...Object.values(prev).map((w) => w.zIndex));
      return { ...prev, [key]: { ...prev[key], ...patch, isOpen: true, isMinimized: false, zIndex: top + 1 } };
    });
  }, []);
  const closeWindow = (key) => setWindows((prev) => ({ ...prev, [key]: { ...prev[key], isOpen: false, isMinimized: false } }));
  const minimizeWindow = (key) => setWindows((prev) => ({ ...prev, [key]: { ...prev[key], isMinimized: true } }));
  const handleTaskbarClick = (key) => {
    const win = windows[key];
    if (win.isMinimized || win.zIndex !== Math.max(...Object.values(windows).map((w) => w.zIndex))) focusWindow(key);
    else minimizeWindow(key);
  };

  const openDoc = (item) => {
    if (item.name === 'Resume.txt') { openWindow('notepad'); return; }
    setDoc(item);
    openWindow('viewer', { title: `${item.name} - Notepad` });
  };
  const openIE = (url) => { setIe((s) => ({ url, n: s.n + 1 })); openWindow('explorer'); };

  // Opening an item from a folder or from Find.
  const openItem = (item) => {
    if (item.type === 'doc') openDoc(item);
    else if (item.type === 'app') openWindow(item.window);
    else if (item.type === 'link') window.open(item.href, '_blank', 'noopener,noreferrer');
    else if (item.type === 'folder') openWindow(item.name === 'FilmHex' ? 'filmhex' : item.name === 'Recycle Bin' ? 'recycle' : 'projects');
  };

  // One dispatcher for the Start menu, MS-DOS, buttons and Run.
  const act = (action) => {
    setStartMenuOpen(false);
    if (typeof action === 'object' && action?.doc) return openDoc(action.doc);
    if (typeof action !== 'string') return;
    if (action.startsWith('doc:')) return openDoc(readme(action.slice(4)));
    if (action.startsWith('close:')) return closeWindow(action.slice(6));
    switch (action) {
      case 'help': return openDoc(HELP);
      case 'bsod': return setShowBSOD(true);
      case 'logoff': setWindows(initialWindows()); return setPhase({ name: 'login' });
      case 'explorer': return openIE(undefined);
      default: if (WINDOWS[action]) openWindow(action);
    }
  };

  const RUN = {
    hidayah: 'hidayahApp', 'hidayah.exe': 'hidayahApp', resume: 'notepad', 'resume.txt': 'notepad', notepad: 'notepad',
    cmd: 'terminal', command: 'terminal', dos: 'terminal', iexplore: 'explorer', ie: 'explorer', internet: 'explorer',
    explorer: 'projects', projects: 'projects', paint: 'paint', mspaint: 'paint', winamp: 'winamp', filmhex: 'filmhex',
    skills: 'system', 'sysdm.cpl': 'system', control: 'display', 'desk.cpl': 'display', display: 'display',
    help: 'help', find: 'find', recycle: 'recycle', contact: 'contact', findustad: 'doc:Findustad',
  };
  const run = (text) => {
    const t = text.toLowerCase();
    if (!t) return false;
    if (RUN[t]) { act(RUN[t]); return true; }
    if (t === 'github') { window.open(LINKS.github, '_blank', 'noopener,noreferrer'); return true; }
    if (t === 'linkedin') { window.open(LINKS.linkedin, '_blank', 'noopener,noreferrer'); return true; }
    if (/^(https?:\/\/|www\.)|\.(com|org|net|io|dev|home)(\/|$)/.test(t)) { openIE(text); return true; }
    const item = ALL.find((i) => i.name.toLowerCase() === t);
    if (item) { openItem(item); return true; }
    return false;
  };

  const powerChoice = (choice) => {
    closeWindow('shutdown');
    setWindows(initialWindows());
    if (choice === 'logoff') setPhase({ name: 'login' });
    else if (choice === 'restart') setPhase({ name: 'boot', startAt: 'bios' });
    else setPhase({ name: 'off' });
  };

  // --- SCREENSAVER: one minute idle on the desktop ---
  useEffect(() => {
    if (phase.name !== 'desktop' || !settings.screensaver || saver) return undefined;
    let last = Date.now();
    const poke = () => { last = Date.now(); };
    const events = ['mousemove', 'mousedown', 'keydown', 'wheel', 'touchstart'];
    events.forEach((e) => window.addEventListener(e, poke));
    const tick = setInterval(() => {
      // Using an app inside a frame (Hidayah) sends no events here: don't interrupt it.
      if (document.activeElement?.tagName === 'IFRAME') { last = Date.now(); return; }
      if (Date.now() - last > 60000) setSaver(true);
    }, 2000);
    return () => { events.forEach((e) => window.removeEventListener(e, poke)); clearInterval(tick); };
  }, [phase.name, settings.screensaver, saver]);
  const wake = useCallback(() => setSaver(false), []);

  // --- RENDER ---
  if (phase.name === 'off') return <SafeToTurnOff onPowerOn={() => setPhase({ name: 'boot', startAt: 'bios' })} />;
  if (phase.name === 'boot' && !showBSOD) return <BootSequence key={phase.startAt} startAt={phase.startAt} onComplete={() => setPhase({ name: 'desktop' })} />;
  if (phase.name === 'login') return <LoginScreen onLogin={() => { setWindows(initialWindows()); setPhase({ name: 'desktop' }); }} />;

  const win = (key, children) => {
    const w = WINDOWS[key];
    return (
      <Window
        {...windows[key]}
        onClose={() => closeWindow(key)}
        onMinimize={() => minimizeWindow(key)}
        onFocus={() => focusWindow(key)}
        initialPosition={{ x: w.x, y: value(w.y) }}
        initialWidth={w.w}
        initialHeight={value(w.h)}
      >
        {children}
      </Window>
    );
  };

  const icons = [
    ['My Computer', 'computer_explorer-4', 'about', 20, 20],
    ['My Projects', 'directory_open_file_mydocs-4', 'projects', 20, 120],
    ['Resume.txt', 'notepad-5', 'notepad', 20, 220],
    ['Internet Explorer', 'msie1-2', 'explorer', 20, 320],
    ['Recycle Bin', 'recycle_bin_full-4', 'recycle', 20, 420],
    ['FilmHex', 'directory_closed-4', 'filmhex', 120, 20],
    ['MS-DOS Prompt', 'console_prompt-0', 'terminal', 120, 120],
    ['Winamp', 'cd_audio_cd-2', 'winamp', 120, 220],
    ['Paint', 'paint_file-2', 'paint', 120, 320],
    ['Do Not Click', 'msg_error-0', 'bsod', 120, 420],
  ];

  return (
    <div className="App" style={{ height: '100vh', width: '100vw', overflow: 'hidden', background: WALLPAPERS[settings.wallpaper]?.css || '#008080' }} onClick={() => setStartMenuOpen(false)}>
      {showBSOD && <BSOD onRestart={() => setShowBSOD(false)} />}
      {saver && <Screensaver onWake={wake} />}

      {!showBSOD && (
        <>
          {icons.map(([label, ic, action, x, y]) => (
            <DesktopIcon key={label} label={label} icon={icon(ic)} startPosition={{ x, y }} onClick={(e) => { e.stopPropagation(); act(action); }} />
          ))}

          {win('about', <Profile onAction={act} />)}
          {win('projects', <FolderView root={PROJECTS} onOpen={openItem} />)}
          {win('filmhex', <FolderView root={FILMHEX} onOpen={openItem} />)}
          {win('recycle', <FolderView root={RECYCLE_BIN} onOpen={openItem} />)}
          {win('viewer', <Notepad key={doc.path} text={doc.text} readOnly />)}
          {win('notepad', <Notepad text={RESUME} />)}
          {win('hidayahApp', <PhoneEmulator src={HIDAYAH_SRC} label="HIDAYAH 2.0" note="Guest demo: AI chat needs Hidayah's server, which isn't hosted here." />)}
          {win('explorer', <InternetExplorer key={ie.n} startUrl={ie.url} onOpenWindow={act} />)}
          {win('terminal', <Terminal onAction={act} />)}
          {win('paint', <Paint />)}
          {win('winamp', <Winamp />)}
          {win('system', <SystemProperties />)}
          {win('contact', <Contact />)}
          {win('run', <RunDialog onRun={run} onClose={() => closeWindow('run')} />)}
          {win('find', <FindDialog onOpen={openItem} />)}
          {win('display', <DisplayProperties settings={settings} onChange={setSettings} onClose={() => closeWindow('display')} />)}
          {win('shutdown', <ShutDownDialog onChoose={powerChoice} onClose={() => closeWindow('shutdown')} />)}

          <Clippy windows={windows} />

          <div onClick={(e) => e.stopPropagation()}>
            <StartMenu isOpen={startMenuOpen} onClose={() => setStartMenuOpen(false)} onAction={act} />
            <Taskbar windows={Object.values(windows).filter((w) => w.isOpen)} onToggle={handleTaskbarClick} onStartClick={() => setStartMenuOpen(!startMenuOpen)} startMenuOpen={startMenuOpen} />
          </div>
        </>
      )}
    </div>
  );
}


export default App;
