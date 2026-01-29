import React, { useState } from 'react';
import '98.css';

const LoginScreen = ({ onLogin }) => {
  const [username, setUsername] = useState('Harris');

  const handleLogin = () => {

    const audio = new Audio('/startup.mp3');
    audio.volume = 0.08;

    audio.play().catch(error => {
      console.error("Audio failed to play:", error);
    });
    

    onLogin();
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      backgroundColor: '#008080',
      zIndex: 99999,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <div className="window" style={{ width: 350 }}>
        <div className="title-bar">
          <div className="title-bar-text">Welcome to Windows 98</div>
        </div>
        <div className="window-body">
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: 20 }}>
            <img 
              src="https://win98icons.alexmeub.com/icons/png/key_win-1.png" 
              alt="key" 
              style={{ width: 48, height: 48, marginRight: 15 }}
            />
            <div>
              <p style={{ margin: 0, marginBottom: 5 }}>Type a user name and password to log on to Windows.</p>
            </div>
          </div>

          <div className="field-row" style={{ marginBottom: 5 }}>
            <label style={{ width: 70 }}>User name:</label>
            <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} />
          </div>
          <div className="field-row" style={{ marginBottom: 15 }}>
            <label style={{ width: 70 }}>Password:</label>
            <input type="password" />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 5 }}>
             <button onClick={handleLogin} style={{ width: 80 }}>OK</button>
             <button style={{ width: 80 }}>Cancel</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;