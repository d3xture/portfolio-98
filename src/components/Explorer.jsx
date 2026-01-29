import React, { useState } from 'react';

const Explorer = () => {
  const [url, setUrl] = useState('www.harris.com');
  const [history, setHistory] = useState(['www.harris.com']);

  const navigate = (newUrl) => {
    setUrl(newUrl);
    setHistory([...history, newUrl]);
  };

  const renderContent = () => {
    switch (url) {
      case 'www.harris.com':
        return (
          <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
            <h1 style={{ color: 'navy' }}>Harris's Web Portal</h1>
            <p>Welcome to my projects showcase.</p>
            <hr />
            <ul>
              <li style={{ marginBottom: '10px' }}>
                <u 
                  style={{ color: 'blue', cursor: 'pointer' }}
                  onClick={() => navigate('www.harris.com/hidayah')}
                >
                  Project Hidayah (AI)
                </u>
                <br />
                <span style={{ fontSize: '12px' }}>An Islamic AI app built with Python & TensorFlow.</span>
              </li>
              <li>
                <u 
                  style={{ color: 'blue', cursor: 'pointer' }}
                  onClick={() => navigate('www.harris.com/security')}
                >
                  Security Research
                </u>
                <br />
                <span style={{ fontSize: '12px' }}>My publications on Network Security.</span>
              </li>
            </ul>
          </div>
        );

      case 'www.harris.com/hidayah':
        return (
          <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
            <h2 style={{ color: 'navy' }}>Project Hidayah</h2>
            <div style={{ border: '1px solid gray', padding: '10px', backgroundColor: '#f0f0f0', marginBottom: '10px' }}>
              [Screenshot Placeholder: AI Dashboard]
            </div>
            <p><b>Tech Stack:</b> Python, TensorFlow, React Native</p>
            <p>Hidayah is a smart assistant designed to help users find prayer times and Quranic resources using NLP.</p>
            <br />
            <u style={{ color: 'blue', cursor: 'pointer' }} onClick={() => navigate('www.harris.com')}>&lt;&lt; Back to Home</u>
          </div>
        );

      case 'www.harris.com/security':
        return (
          <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
            <h2 style={{ color: 'navy' }}>Security Research</h2>
            <p><b>University:</b> Kohat University of Science and Technology</p>
            <p>I specialize in network penetration testing and ethical hacking.</p>
            <ul>
              <li>Term Project: "Vulnerability Analysis of IoT Devices"</li>
              <li>Certifications: Google Cybersecurity Professional</li>
            </ul>
            <br />
            <u style={{ color: 'blue', cursor: 'pointer' }} onClick={() => navigate('www.harris.com')}>&lt;&lt; Back to Home</u>
          </div>
        );

      default:
        return (
          <div style={{ padding: '20px', textAlign: 'center' }}>
            <h1>404 Not Found</h1>
            <p>The page cannot be displayed.</p>
            <u style={{ color: 'blue', cursor: 'pointer' }} onClick={() => navigate('www.harris.com')}>Go Home</u>
          </div>
        );
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', backgroundColor: '#c0c0c0' }}>
      {/* TOOLBAR */}
      <div style={{ padding: '3px', borderBottom: '1px solid gray', display: 'flex', gap: '5px' }}>
        <button disabled>Back</button>
        <button disabled>Forward</button>
        <button disabled>Stop</button>
        <button onClick={() => navigate('www.harris.com')}>Home</button>
      </div>
      
      {/* ADDRESS BAR */}
      <div style={{ padding: '3px', borderBottom: '1px solid gray', display: 'flex', alignItems: 'center', gap: '5px' }}>
        <span style={{ fontSize: '12px' }}>Address:</span>
        <input 
          type="text" 
          value={url} 
          readOnly
          style={{ flexGrow: 1, border: '1px inset white' }} 
        />
      </div>

      {/* WEB VIEW */}
      <div style={{ flexGrow: 1, backgroundColor: 'white', border: '2px inset white', overflow: 'auto' }}>
        {renderContent()}
      </div>
    </div>
  );
};

export default Explorer;