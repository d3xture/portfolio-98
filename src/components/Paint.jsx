import React, { useRef, useState, useEffect } from 'react';

// --- UPDATED ICON COMPONENT FOR HORIZONTAL STRIP ---
const PaintIconButton = ({ row, col, active, onClick, toolName }) => {
  // The sprite is a horizontal line of icons, 16px wide each.
  // We calculate the index based on the 2-column grid layout.
  // Row 0, Col 0 = Index 0
  // Row 0, Col 1 = Index 1
  // Row 1, Col 0 = Index 2...
  const index = (row * 2) + col; 
  const iconSize = 16;
  
  // Shift background LEFT to find the right icon
  const bgPosX = -(index * iconSize); 
  const bgPosY = 0; // Since it's a single horizontal line, Y is always 0

  return (
    <div
      onClick={onClick}
      title={toolName}
      style={{
        width: '24px',
        height: '24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        // The Classic 3D Button Style
        borderLeft: active ? '1px solid #808080' : '1px solid #fff',
        borderTop: active ? '1px solid #808080' : '1px solid #fff',
        borderRight: active ? '1px solid #fff' : '1px solid #808080',
        borderBottom: active ? '1px solid #fff' : '1px solid #808080',
        backgroundColor: '#c0c0c0', 
        outline: active ? '1px dotted black' : 'none', // Optional active focus
        outlineOffset: '-4px',
        cursor: 'default',
        boxSizing: 'border-box'
      }}
    >
      <div style={{
        width: `${iconSize}px`,
        height: `${iconSize}px`,
        backgroundImage: 'url(/paint-icons.png)',
        backgroundPosition: `${bgPosX}px ${bgPosY}px`,
        imageRendering: 'pixelated', // Keeps it crisp
        backgroundRepeat: 'no-repeat'
      }} />
    </div>
  );
};

const Paint = () => {
  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [color, setColor] = useState('#000000');
  const [tool, setTool] = useState('brush'); 
  const [brushSize, setBrushSize] = useState(3);

  // Initialize Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
  }, []);

  const getCoordinates = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    };
  };

  const startDrawing = (e) => {
    const { x, y } = getCoordinates(e);
    const ctx = canvasRef.current.getContext('2d');
    ctx.beginPath();
    ctx.moveTo(x, y);
    setIsDrawing(true);
  };

  const draw = (e) => {
    if (!isDrawing) return;
    const { x, y } = getCoordinates(e);
    const ctx = canvasRef.current.getContext('2d');
    
    if (tool === 'eraser') {
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 15;
    } else if (tool === 'brush') {
      ctx.strokeStyle = color;
      ctx.lineWidth = brushSize * 2;
    } else if (tool === 'pencil') {
      ctx.strokeStyle = color;
      ctx.lineWidth = 1;
    }
    
    if (['brush', 'eraser', 'pencil'].includes(tool)) {
        ctx.lineTo(x, y);
        ctx.stroke();
    }
  };

  const stopDrawing = () => {
    const ctx = canvasRef.current.getContext('2d');
    ctx.closePath();
    setIsDrawing(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', backgroundColor: '#c0c0c0' }}>
      
      {/* MENU BAR */}
      <div style={{ display: 'flex', gap: '15px', padding: '2px 5px', borderBottom: '1px solid gray', fontSize: '12px', color: 'black', cursor: 'default', userSelect: 'none' }}>
        <span><u>F</u>ile</span><span><u>E</u>dit</span><span><u>V</u>iew</span><span><u>I</u>mage</span><span><u>C</u>olors</span><span><u>H</u>elp</span>
      </div>

      {/* MAIN AREA */}
      <div style={{ display: 'flex', flexGrow: 1, overflow: 'hidden' }}>
        
        {/* LEFT TOOLBAR */}
        <div style={{ 
          width: '56px', padding: '4px', display: 'grid', gridTemplateColumns: '1fr 1fr', 
          gap: '2px', alignContent: 'start', borderRight: '1px solid #808080'
        }}>
           {/* Row 0 */}
           <PaintIconButton row={0} col={0} toolName="Free-Form Select" />
           <PaintIconButton row={0} col={1} toolName="Select" />
           
           {/* Row 1 */}
           <PaintIconButton row={1} col={0} toolName="Eraser/Color Eraser" active={tool === 'eraser'} onClick={() => setTool('eraser')} />
           <PaintIconButton row={1} col={1} toolName="Fill With Color" />
           
           {/* Row 2 */}
           <PaintIconButton row={2} col={0} toolName="Pick Color" />
           <PaintIconButton row={2} col={1} toolName="Magnifier" />
           
           {/* Row 3 */}
           <PaintIconButton row={3} col={0} toolName="Pencil" active={tool === 'pencil'} onClick={() => setTool('pencil')} />
           <PaintIconButton row={3} col={1} toolName="Brush" active={tool === 'brush'} onClick={() => setTool('brush')} />
           
           {/* Row 4 */}
           <PaintIconButton row={4} col={0} toolName="Airbrush" />
           <PaintIconButton row={4} col={1} toolName="Text" />
           
           {/* Row 5 */}
           <PaintIconButton row={5} col={0} toolName="Line" />
           <PaintIconButton row={5} col={1} toolName="Curve" />
           
           {/* Row 6 */}
           <PaintIconButton row={6} col={0} toolName="Rectangle" />
           <PaintIconButton row={6} col={1} toolName="Polygon" />
           
           {/* Row 7 */}
           <PaintIconButton row={7} col={0} toolName="Ellipse" />
           <PaintIconButton row={7} col={1} toolName="Rounded Rectangle" />

           {/* Brush Size Indicator */}
           <div style={{ gridColumn: '1 / span 2', marginTop: '5px', height: '30px', border: '2px inset white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ width: brushSize, height: brushSize, backgroundColor: 'black', borderRadius: '50%' }}></div>
           </div>
        </div>

        {/* CANVAS AREA */}
        <div style={{ flexGrow: 1, backgroundColor: '#808080', padding: '15px', overflow: 'auto', display: 'flex', borderLeft: '1px solid white', borderTop: '1px solid #808080' }}>
          <canvas
            ref={canvasRef} width={500} height={400}
            style={{ backgroundColor: 'white', cursor: tool === 'eraser' ? 'cell' : 'crosshair', boxShadow: '3px 3px 0px rgba(0,0,0,0.5)' }}
            onMouseDown={startDrawing} onMouseMove={draw} onMouseUp={stopDrawing} onMouseLeave={stopDrawing}
          />
        </div>
      </div>

      {/* BOTTOM COLOR PALETTE */}
      <div style={{ height: '46px', padding: '4px', borderTop: '1px solid #c0c0c0', display: 'flex', alignItems: 'center', backgroundColor: '#c0c0c0' }}>
        <div style={{ width: '30px', height: '30px', border: '2px inset white', marginRight: '10px', position: 'relative', backgroundColor: 'white' }}>
            <div style={{ position: 'absolute', right: 2, bottom: 2, width: 15, height: 15, backgroundColor: 'white', border: '1px solid gray' }}></div>
            <div style={{ position: 'absolute', left: 4, top: 4, width: 15, height: 15, backgroundColor: color, border: '1px solid gray', zIndex: 2 }}></div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(14, 1fr)', gap: '1px' }}>
            {['#000000', '#808080', '#800000', '#808000', '#008000', '#008080', '#000080', '#800080', '#808040', '#004040', '#0080ff', '#004080', '#8000ff', '#804000', '#ffffff', '#c0c0c0', '#ff0000', '#ffff00', '#00ff00', '#00ffff', '#00ff00', '#ff00ff', '#ffff80', '#00ff80', '#80ffff', '#8080ff', '#ff8000', '#ff8080'].map((c) => (
                <div key={c} onClick={() => { setColor(c); setTool('brush'); }} style={{ width: '15px', height: '15px', backgroundColor: c, border: '1px solid gray', cursor: 'default', boxShadow: 'inset 1px 1px #fff' }} />
            ))}
        </div>
      </div>
    </div>
  );
};

export default Paint;