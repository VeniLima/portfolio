import React, { useState, useEffect } from 'react';
import { LayoutGrid, Sun, Moon } from 'lucide-react';
import './Taskbar.css';

const Taskbar = ({ openWindows, activeWindowId, onWindowClick, isDarkMode, toggleDarkMode }) => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="taskbar win95-border-outset">
      <button className="start-button win95-button">
        <span className="start-icon" style={{ display: 'flex', alignItems: 'center' }}><LayoutGrid size={18} /></span> Iniciar
      </button>
      
      <div className="taskbar-windows">
        {openWindows.map(win => (
          <button 
            key={win.id} 
            className={`win95-button taskbar-window-btn ${activeWindowId === win.id ? 'active' : ''}`}
            onClick={() => onWindowClick(win.id)}
          >
            {win.title}
          </button>
        ))}
      </div>

      <button className="win95-button" style={{ marginRight: '4px', padding: '2px 6px', display: 'flex', alignItems: 'center', gap: '4px' }} onClick={toggleDarkMode}>
        {isDarkMode ? <><Sun size={16} /> Claro</> : <><Moon size={16} /> Escuro</>}
      </button>

      <div className="taskbar-clock win95-border-inset">
        {formatTime(time)}
      </div>
    </div>
  );
};

export default Taskbar;
