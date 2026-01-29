import React, { useState } from 'react';

const SystemProperties = () => {
  const [activeTab, setActiveTab] = useState('general');
  // State for the Device Manager tree (which categories are open)
  const [expandedNodes, setExpandedNodes] = useState({
    languages: true, // Default open
    ai: false,
    security: false,
    tools: false
  });

  const toggleNode = (node) => {
    setExpandedNodes(prev => ({ ...prev, [node]: !prev[node] }));
  };

  // --- REUSABLE TAB BUTTON COMPONENT ---
  const TabButton = ({ id, label }) => (
    <button 
      onClick={() => setActiveTab(id)}
      style={{
        flexGrow: 1,
        padding: '2px 5px',
        borderTop: activeTab === id ? '2px solid white' : 'none',
        borderLeft: activeTab === id ? '2px solid white' : 'none',
        borderRight: activeTab === id ? '2px solid black' : 'none',
        borderBottom: activeTab === id ? 'none' : 'none',
        backgroundColor: '#c0c0c0',
        marginBottom: '-2px', // Overlaps the border below
        zIndex: activeTab === id ? 10 : 0,
        fontWeight: 'bold',
        cursor: 'pointer',
        borderRadius: '3px 3px 0 0'
      }}
    >
      {label}
    </button>
  );

  return (
    <div style={{ padding: '10px', height: '100%', display: 'flex', flexDirection: 'column' }}>
      
      {/* TABS HEADER */}
      <div style={{ display: 'flex', borderBottom: '2px solid white', paddingLeft: '5px', gap: '2px' }}>
        <TabButton id="general" label="General" />
        <TabButton id="device" label="Device Manager" />
        <TabButton id="performance" label="Performance" />
      </div>

      {/* TAB CONTENT CONTAINER */}
      <div style={{ 
        flexGrow: 1, 
        border: '2px solid white', 
        borderTop: 'none', 
        borderRight: '2px solid gray',
        borderBottom: '2px solid gray',
        padding: '15px',
        backgroundColor: '#c0c0c0'
      }}>
        
        {/* --- GENERAL TAB --- */}
        {activeTab === 'general' && (
          <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}>
            <img 
              src="https://win98icons.alexmeub.com/icons/png/computer_explorer-4.png" 
              alt="computer" 
              style={{ width: '48px', height: '48px' }}
            />
            <div style={{ fontSize: '13px' }}>
              <p style={{ marginTop: 0, fontWeight: 'bold' }}>System:</p>
              <p style={{ marginLeft: '10px' }}>Microsoft Windows 98</p>
              <p style={{ marginLeft: '10px' }}>Second Edition</p>
              <p style={{ marginLeft: '10px' }}>4.10.1998</p>
              
              <p style={{ fontWeight: 'bold' }}>Registered to:</p>
              <p style={{ marginLeft: '10px' }}>Harris</p>
              <p style={{ marginLeft: '10px' }}>Kohat University (KUST)</p>
              
              <p style={{ fontWeight: 'bold' }}>Computer:</p>
              <p style={{ marginLeft: '10px' }}>CS Student / AI Dev</p>
              <p style={{ marginLeft: '10px' }}>32.0MB RAM</p>
              <p style={{ marginLeft: '10px' }}>Project: Hidayah AI</p>
            </div>
          </div>
        )}

        {/* --- DEVICE MANAGER TAB (SKILLS) --- */}
        {activeTab === 'device' && (
          <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            <div style={{ marginBottom: '10px', fontSize: '12px' }}>
              View devices by connection:
            </div>
            
            <div style={{ 
              flexGrow: 1, 
              backgroundColor: 'white', 
              border: '2px inset white', 
              padding: '5px',
              overflowY: 'auto'
            }}>
              <TreeItem 
                label="Computer" 
                isOpen={true} 
                icon="https://win98icons.alexmeub.com/icons/png/computer_explorer-0.png"
              >
                {/* 1. Programming Languages */}
                <TreeItem 
                  label="Programming Languages" 
                  isOpen={expandedNodes.languages} 
                  onClick={() => toggleNode('languages')}
                  icon="https://win98icons.alexmeub.com/icons/png/script-0.png"
                >
                  <Skill name="Python (Advanced)" />
                  <Skill name="C++ (Intermediate)" />
                  <Skill name="JavaScript / React" />
                </TreeItem>

                {/* 2. AI & Security */}
                <TreeItem 
                  label="AI & Security" 
                  isOpen={expandedNodes.ai} 
                  onClick={() => toggleNode('ai')}
                  icon="https://win98icons.alexmeub.com/icons/png/security_key-0.png"
                >
                  <Skill name="Machine Learning (TensorFlow)" />
                  <Skill name="Network Security" />
                  <Skill name="Cryptography Basics" />
                </TreeItem>

                {/* 3. Projects */}
                <TreeItem 
                  label="Disk Drives (Projects)" 
                  isOpen={expandedNodes.security} 
                  onClick={() => toggleNode('security')}
                  icon="https://win98icons.alexmeub.com/icons/png/hard_disk_drive-0.png"
                >
                  <Skill name="Hidayah Islamic App (C:)" />
                  <Skill name="Portfolio.exe (D:)" />
                </TreeItem>
              </TreeItem>
            </div>
          </div>
        )}

        {/* --- PERFORMANCE TAB (Joke Stats) --- */}
        {activeTab === 'performance' && (
           <div style={{ textAlign: 'center', marginTop: '20px' }}>
             <p>System Resources:</p>
             <div style={{ border: '1px solid gray', height: '20px', width: '100%', backgroundColor: 'white', marginBottom: '5px' }}>
                <div style={{ width: '90%', height: '100%', backgroundColor: 'navy' }}></div>
             </div>
             <p>90% Free System Resources</p>
             <br/>
             <p>File System: 32-bit</p>
             <p>Virtual Memory: 32-bit</p>
             <p>Coffee Level: Critical</p>
           </div>
        )}
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '10px', gap: '5px' }}>
        <button style={{ width: '80px' }}>OK</button>
        <button style={{ width: '80px' }}>Cancel</button>
      </div>
    </div>
  );
};

// --- HELPER COMPONENTS FOR THE TREE ---
const TreeItem = ({ label, isOpen, onClick, children, icon }) => (
  <div style={{ marginLeft: '20px' }}>
    <div style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }} onClick={onClick}>
      {/* Plus/Minus Box */}
      {onClick && (
        <div style={{ 
          width: '9px', height: '9px', border: '1px solid gray', 
          display: 'flex', alignItems: 'center', justifyContent: 'center', 
          fontSize: '8px', marginRight: '5px', backgroundColor: 'white' 
        }}>
          {isOpen ? '-' : '+'}
        </div>
      )}
      {!onClick && <div style={{ width: '14px' }}></div>} {/* Spacer for items with no children */}
      
      {icon && <img src={icon} alt="" style={{ width: '16px', height: '16px', marginRight: '5px' }} />}
      <span style={{ fontSize: '12px' }}>{label}</span>
    </div>
    {isOpen && <div>{children}</div>}
  </div>
);

const Skill = ({ name }) => (
  <div style={{ marginLeft: '38px', display: 'flex', alignItems: 'center', padding: '1px 0' }}>
    <img src="https://win98icons.alexmeub.com/icons/png/template_empty-0.png" alt="" style={{ width: '16px', height: '16px', marginRight: '5px' }} />
    <span style={{ fontSize: '12px' }}>{name}</span>
  </div>
);

export default SystemProperties;