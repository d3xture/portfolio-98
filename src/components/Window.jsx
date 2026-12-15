import React, { useRef, useState } from 'react';
import Draggable from 'react-draggable';
import { Resizable } from 'react-resizable';
import '98.css';

const Window = ({ 
  title, 
  children, 
  isOpen, 
  onClose, 
  onMinimize, 
  zIndex, 
  onFocus, 
  isMinimized,
  initialWidth = 350,  // Reverted default to 350px
  initialHeight = 250,  // Smaller default height
  initialPosition,
}) => {
  const nodeRef = useRef(null);
  const [isMaximized, setIsMaximized] = useState(false);
  
  // Initialize state with the passed props
  const [size, setSize] = useState({ width: initialWidth, height: initialHeight });

  if (!isOpen) return null;

  // Default: to the right of the desktop icons, kept on screen.
  const vw = typeof window !== 'undefined' ? window.innerWidth : 1280;
  const vh = typeof window !== 'undefined' ? window.innerHeight : 800;
  const wanted = initialPosition || { x: 330, y: 20 };
  const defaultPosition = {
    x: Math.max(0, Math.min(wanted.x, vw - size.width)),
    y: Math.max(0, Math.min(wanted.y, vh - 40 - size.height)),
  };
  // Minimized windows stay mounted (hidden) so apps inside keep their state.
  const hidden = isMinimized ? { display: 'none' } : {};

  const onResize = (event, { size }) => {
    setSize({ width: size.width, height: size.height });
  };

  // Phones: every window fills the screen, like an app.
  const phone = vw < 700;
  const full = isMaximized || phone;

  const windowStyle = full ? {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100vw',
    height: 'calc(100vh - 40px)',
    zIndex: zIndex,
    display: 'flex',
    flexDirection: 'column',
    ...hidden
  } : {
    position: 'absolute',
    width: size.width,
    height: size.height,
    zIndex: zIndex,
    display: 'flex',
    flexDirection: 'column',
    ...hidden
  };

  if (full) {
    return (
      <div className="window" style={windowStyle} onMouseDown={onFocus}>
        <div className="title-bar">
          <div className="title-bar-text">{title}</div>
          <div className="title-bar-controls">
            <button aria-label="Minimize" onClick={onMinimize} />
            {!phone && <button aria-label="Restore" onClick={() => setIsMaximized(false)} />}
            <button aria-label="Close" onClick={onClose} />
          </div>
        </div>
        <div className="window-body" style={{ flexGrow: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          {children}
        </div>
      </div>
    );
  }

  return (
    <Draggable nodeRef={nodeRef} handle=".title-bar" onMouseDown={onFocus} defaultPosition={defaultPosition}>
      <Resizable 
        width={size.width} 
        height={size.height} 
        onResize={onResize}
        resizeHandles={['se', 'e', 's']}
        minConstraints={[200, 150]} 
        maxConstraints={[1600, 1200]}
      >
        <div ref={nodeRef} className="window" style={windowStyle}>
          <div className="title-bar">
            <div className="title-bar-text">{title}</div>
            <div className="title-bar-controls">
              <button aria-label="Minimize" onClick={onMinimize} />
              <button aria-label="Maximize" onClick={() => setIsMaximized(true)} />
              <button aria-label="Close" onClick={onClose} />
            </div>
          </div>
          <div className="window-body" style={{ flexGrow: 1, margin: 0, padding: '3px', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
            {children}
          </div>
        </div>
      </Resizable>
    </Draggable>
  );
};

export default Window;