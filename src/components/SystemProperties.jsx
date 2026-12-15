import React, { useState } from 'react';
import { PROFILE, SKILLS } from '../data/content';

const SystemProperties = () => {
  const [activeTab, setActiveTab] = useState('general');
  // State for the Device Manager tree (which categories are open)
  const [expandedNodes, setExpandedNodes] = useState({ 0: true });

  const toggleNode = (node) => {
    setExpandedNodes(prev => ({ ...prev, [node]: !prev[node] }));
  };

  return (
    <div style={{ padding: '10px', height: '100%', display: 'flex', flexDirection: 'column' }}>
      
      {/* TABS HEADER */}
      <div style={{ display: 'flex', borderBottom: '2px solid white', paddingLeft: '5px', gap: '2px' }}>
        <TabButton activeTab={activeTab} setActiveTab={setActiveTab} id="general" label="General" />
        <TabButton activeTab={activeTab} setActiveTab={setActiveTab} id="device" label="Device Manager" />
        <TabButton activeTab={activeTab} setActiveTab={setActiveTab} id="performance" label="Performance" />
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
              src="icons/computer_explorer-4.png" 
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
              <p style={{ marginLeft: '10px' }}>{PROFILE.education}</p>
              
              <p style={{ fontWeight: 'bold' }}>Computer:</p>
              <p style={{ marginLeft: '10px' }}>{PROFILE.title}</p>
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
                icon="icons/computer_explorer-0.png"
              >
                {SKILLS.map((g, i) => (
                  <TreeItem
                    key={g.group}
                    label={g.group}
                    isOpen={!!expandedNodes[i]}
                    onClick={() => toggleNode(i)}
                    icon={['icons/executable_script-0.png', 'icons/msie1-2.png', 'icons/hard_disk_drive-0.png', 'icons/key_padlock-0.png', 'icons/chm-2.png'][i % 5]}
                  >
                    {g.items.map((it) => <Skill key={it} name={it} />)}
                  </TreeItem>
                ))}
                <TreeItem label="Projects" isOpen={!!expandedNodes.p} onClick={() => toggleNode('p')} icon="icons/directory_closed-4.png">
                  <Skill name="Hidayah 2.0 (C:)" />
                  <Skill name="Findustad AI (D:)" />
                  <Skill name="Portfolio98.exe (E:)" />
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

// --- REUSABLE TAB BUTTON COMPONENT ---
const TabButton = ({ id, label, activeTab, setActiveTab }) => (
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
    <img src="icons/template_empty-0.png" alt="" style={{ width: '16px', height: '16px', marginRight: '5px' }} />
    <span style={{ fontSize: '12px' }}>{name}</span>
  </div>
);

export default SystemProperties;