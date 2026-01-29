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
  initialHeight = 250  // Smaller default height
}) => {
  const nodeRef = useRef(null);
  const [isMaximized, setIsMaximized] = useState(false);
  
  // Initialize state with the passed props
  const [size, setSize] = useState({ width: initialWidth, height: initialHeight });

  if (!isOpen || isMinimized) return null;

  const onResize = (event, { size }) => {
    setSize({ width: size.width, height: size.height });
  };

  const windowStyle = isMaximized ? {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100vw',
    height: 'calc(100vh - 40px)',
    zIndex: zIndex,
    display: 'flex',
    flexDirection: 'column'
  } : {
    position: 'absolute',
    width: size.width,
    height: size.height,
    zIndex: zIndex,
    display: 'flex',
    flexDirection: 'column'
  };

  if (isMaximized) {
    return (
      <div className="window" style={windowStyle}>
        <div className="title-bar">
          <div className="title-bar-text">{title}</div>
          <div className="title-bar-controls">
            <button aria-label="Minimize" onClick={onMinimize} />
            <button aria-label="Restore" onClick={() => setIsMaximized(false)} />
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
    <Draggable nodeRef={nodeRef} handle=".title-bar" onMouseDown={onFocus}>
      <Resizable 
        width={size.width} 
        height={size.height} 
        onResize={onResize}
        resizeHandles={['se', 'e', 's']}
        minConstraints={[200, 150]} 
        maxConstraints={[1000, 800]}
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