import React, { useEffect, useRef, useState } from 'react';
import { ROOT, findFolder } from '../data/fs';
import { PROFILE, SKILLS, LINKS } from '../data/content';

// MS-DOS Prompt that walks the same file tree as the folders.
// onAction(action) opens windows: 'hidayahApp', 'doc:<path>', 'bsod', 'close', ...
const APPS = {
  hidayah: 'hidayahApp', 'hidayah.exe': 'hidayahApp',
  notepad: 'notepad', resume: 'notepad', paint: 'paint', mspaint: 'paint', winamp: 'winamp',
  iexplore: 'explorer', ie: 'explorer', explorer: 'projects', projects: 'projects',
  sysdm: 'system', skills: 'system', help: 'help', filmhex: 'filmhex',
};

const SYSINFO = (cols) => `
   .--------.     ${PROFILE.name}@HARRIS-98
   |  .--.  |     -----------------
   |  |  |  |     Role:      ${PROFILE.title}
   |  '--'  |     Location:  ${PROFILE.location}
   '--------'     Education: ${PROFILE.education}
    _|____|_      Stack:     ${cols}
   [________]     Shell:     COMMAND.COM (React edition)
                  Uptime:    since you pressed the power button`;

const HELP = `Commands:
  HELP            this list
  DIR             list files here
  CD <folder>     open a folder (CD .. to go up)
  TYPE <file>     print a text file
  START <app>     run hidayah, notepad, paint, winamp, ie
  WHOAMI          who's behind this machine
  SKILLS          what I work with
  SYSINFO         system information
  CONTACT         where to find me
  CLS             clear the screen
  EXIT            close this window
Tip: use Tab to complete names, Up/Down for history.`;

const Terminal = ({ onAction }) => {
  const [cwd, setCwd] = useState([]); // folder names below C:
  const [lines, setLines] = useState([
    'Microsoft(R) Windows 98',
    '   (C)Copyright Microsoft Corp 1981-1998.',
    '',
    'Harris 98 portfolio shell. Type HELP to begin.',
    '',
  ]);
  const [input, setInput] = useState('');
  const [past, setPast] = useState([]);
  const [pastPos, setPastPos] = useState(-1);
  const endRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => { endRef.current?.scrollIntoView({ block: 'end' }); }, [lines]);

  const prompt = 'C:\\' + cwd.join('\\') + '>';
  const folder = findFolder(cwd) || ROOT;
  const byName = (name) => folder.children.find((c) => c.name.toLowerCase() === name.toLowerCase());

  const run = (raw) => {
    const text = raw.trim();
    const out = [];
    const say = (...t) => out.push(...t.join('\n').split('\n'));
    const [cmdRaw, ...rest] = text.split(/\s+/);
    const cmd = (cmdRaw || '').toLowerCase();
    const arg = rest.join(' ').replace(/^"|"$/g, '');
    let next = cwd;

    switch (cmd) {
      case '': break;
      case 'help': case '/?': say(HELP); break;
      case 'cls': setLines([]); setInput(''); return;
      case 'dir': case 'ls': {
        say(` Volume in drive C is HARRIS98`, ` Directory of ${prompt.slice(0, -1)}`, '');
        if (cwd.length) say('..             <DIR>');
        folder.children.forEach((c) => say(`${c.name.padEnd(30)} ${c.type === 'folder' ? '<DIR>' : c.type === 'app' ? '<APP>' : c.type === 'link' ? '<URL>' : '     '}`));
        say(`        ${folder.children.length} item(s)`);
        break;
      }
      case 'cd': case 'chdir': {
        if (!arg || arg === '.') { say(prompt.slice(0, -1)); break; }
        if (arg === '..') { next = cwd.slice(0, -1); break; }
        if (arg === '\\' || arg === '/') { next = []; break; }
        const target = arg.replace(/^c:\\?/i, '').split(/[\\/]/).filter(Boolean);
        const base = /^[\\/]|^c:/i.test(arg) ? [] : cwd;
        const names = [...base, ...target];
        const f = findFolder(names);
        if (f) next = names.map((n, i) => findFolder(names.slice(0, i + 1)).name);
        else say('Invalid directory');
        break;
      }
      case 'type': {
        const item = byName(arg);
        if (!item) say('File not found - ' + (arg || '(none)'));
        else if (item.type !== 'doc') say(`${item.name} is not a text file. Try START ${item.name}`);
        else say(item.text);
        break;
      }
      case 'start': case 'run': {
        const name = arg.toLowerCase();
        const item = byName(arg);
        if (APPS[name]) { onAction(APPS[name]); say(`Starting ${arg}...`); }
        else if (item?.type === 'doc') { onAction({ doc: item }); say(`Opening ${item.name}...`); }
        else if (item?.type === 'app') { onAction(item.window); say(`Starting ${item.name}...`); }
        else if (item?.type === 'link') { window.open(item.href, '_blank', 'noopener,noreferrer'); say(`Opening ${item.href}`); }
        else say(`Cannot find '${arg}'. Try: START hidayah`);
        break;
      }
      case 'hidayah': case 'hidayah.exe': onAction('hidayahApp'); say('Starting Hidayah.exe...'); break;
      case 'notepad': case 'paint': case 'mspaint': case 'winamp': case 'iexplore': case 'explorer':
        onAction(APPS[cmd]); say(`Starting ${cmd}...`); break;
      case 'whoami': case 'about': say(`${PROFILE.name} - ${PROFILE.title}`, PROFILE.tagline, PROFILE.location); break;
      case 'skills': SKILLS.forEach((s) => say(`${(s.group + ':').padEnd(22)} ${s.items.join(', ')}`)); break;
      case 'sysinfo': case 'neofetch': case 'ver': say(SYSINFO(SKILLS[0].items.slice(0, 3).join(', '))); break;
      case 'contact': say(`GitHub:   ${LINKS.github.replace('https://', '')}`, `LinkedIn: ${LINKS.linkedin.replace('https://', '')}`, `FilmHex:  ${LINKS.filmhex.replace('https://', '')}`); break;
      case 'resume': onAction('notepad'); say('Opening Resume.txt...'); break;
      case 'projects': say('Hidayah    - AI Islamic companion (START hidayah)', 'Findustad  - services marketplace, AI intake assistant', 'Data Science - SpaceX, TensorFlow, IronPulse', 'Type CD "My Projects" then DIR for more.'); break;
      case 'date': say('The current date is: ' + new Date().toLocaleDateString()); break;
      case 'time': say('The current time is: ' + new Date().toLocaleTimeString()); break;
      case 'echo': say(arg); break;
      case 'exit': onAction('close:terminal'); break;
      case 'sudo': say('Nice try. This is MS-DOS - everyone is root here.'); break;
      case 'rm': case 'del': case 'deltree': say('Access denied. Harris worked hard on these files.'); break;
      case 'format': say('Formatting drive C:...'); setTimeout(() => onAction('bsod'), 900); break;
      case 'git': say(arg.startsWith('push') ? 'Everything up-to-date.' : 'git: try it on github.com/sourceHarris'); break;
      default: say('Bad command or file name');
    }

    setLines((l) => [...l, prompt + raw, ...out, '']);
    if (next !== cwd) setCwd(next);
    if (text) { setPast((p) => [...p, text]); setPastPos(-1); }
    setInput('');
  };

  const onKey = (e) => {
    if (e.key === 'Enter') run(input);
    else if (e.key === 'ArrowUp' && past.length) {
      e.preventDefault();
      const p = pastPos < 0 ? past.length - 1 : Math.max(0, pastPos - 1);
      setPastPos(p); setInput(past[p]);
    } else if (e.key === 'ArrowDown' && pastPos >= 0) {
      e.preventDefault();
      const p = pastPos + 1;
      if (p >= past.length) { setPastPos(-1); setInput(''); } else { setPastPos(p); setInput(past[p]); }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const m = input.match(/^(\S+\s+)(.*)$/);
      if (!m) return;
      const hit = folder.children.find((c) => c.name.toLowerCase().startsWith(m[2].replace(/^"/, '').toLowerCase()));
      if (hit) setInput(m[1] + (hit.name.includes(' ') ? `"${hit.name}"` : hit.name));
    }
  };

  return (
    <div
      onClick={() => inputRef.current?.focus()}
      style={{ backgroundColor: 'black', color: '#c0c0c0', fontFamily: "'Courier New', monospace", fontSize: 14, height: '100%', padding: 5, overflowY: 'auto', boxSizing: 'border-box' }}
    >
      {lines.map((line, i) => <div key={i} style={{ whiteSpace: 'pre-wrap', minHeight: '1.1em' }}>{line}</div>)}
      <div style={{ display: 'flex' }}>
        <span style={{ whiteSpace: 'pre' }}>{prompt}</span>
        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKey}
          autoFocus
          spellCheck={false}
          aria-label="Command"
          style={{ backgroundColor: 'transparent', color: 'white', border: 'none', outline: 'none', fontFamily: 'inherit', fontSize: 'inherit', flexGrow: 1, caretColor: 'white', boxShadow: 'none', padding: 0 }}
        />
      </div>
      <div ref={endRef} />
    </div>
  );
};

export default Terminal;
