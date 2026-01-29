import React, { useState, useEffect, useRef } from 'react';

const Terminal = () => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([
    { type: 'output', text: 'Microsoft(R) Windows 98' },
    { type: 'output', text: ' (C) Copyright Microsoft Corp 1981-1998.' },
    { type: 'output', text: ' ' },
    { type: 'output', text: 'Type "help" for a list of commands.' },
    { type: 'output', text: ' ' }
  ]);
  const endRef = useRef(null);

  // Auto-scroll to bottom
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleCommand = (e) => {
    if (e.key === 'Enter') {
      const cmd = input.trim().toLowerCase();
      const newHistory = [...history, { type: 'input', text: `C:\\USERS\\HARRIS> ${input}` }];

      // --- COMMAND LOGIC ---
      let response = '';
      switch (cmd) {
        case 'help':
          response = 'Available commands: about, skills, projects, contact, cls, exit';
          break;
        case 'about':
          response = 'Harris | CS Student at Kohat University | Focused on AI & Security.';
          break;
        case 'skills':
          response = 'JavaScript, React, Python, C++, Network Security, AI Integration.';
          break;
        case 'projects':
          response = '1. Hidayah (AI Islamic App)\n2. Windows 98 Portfolio\n3. University Term Projects';
          break;
        case 'contact':
          response = 'Email: harris@example.com';
          break;
        case 'cls':
          setHistory([]);
          setInput('');
          return; // Special case: clear history
        case 'exit':
           response = 'Closing session... (Click X to close window)';
           break;
        default:
          response = `Bad command or file name: "${cmd}"`;
      }

      setHistory([...newHistory, { type: 'output', text: response }]);
      setInput('');
    }
  };

  return (
    <div style={{ 
      backgroundColor: 'black', 
      color: '#c0c0c0', 
      fontFamily: "'Courier New', monospace", 
      fontSize: '14px',
      height: '100%', 
      padding: '5px',
      overflowY: 'auto'
    }}>
      {history.map((line, i) => (
        <div key={i} style={{ whiteSpace: 'pre-wrap', marginBottom: '2px' }}>
          {line.text}
        </div>
      ))}
      
      <div style={{ display: 'flex' }}>
        <span>C:\USERS\HARRIS&gt;&nbsp;</span>
        <input 
          type="text" 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleCommand}
          autoFocus
          style={{ 
            backgroundColor: 'transparent', 
            color: 'white', 
            border: 'none', 
            outline: 'none', 
            fontFamily: 'inherit',
            flexGrow: 1,
            caretColor: 'white'
          }}
        />
      </div>
      <div ref={endRef} />
    </div>
  );
};

export default Terminal;