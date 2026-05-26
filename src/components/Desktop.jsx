import React, { useState, useEffect } from 'react';
import Taskbar from './Taskbar';
import Window from './Window';
import Icon from './Icon';
import GitHubProjects from './GitHubProjects';

const Desktop = () => {
  const [windows, setWindows] = useState([]);
  const [activeWindowId, setActiveWindowId] = useState(null);
  const [nextZIndex, setNextZIndex] = useState(10);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark-mode', isDarkMode);
  }, [isDarkMode]);

  const toggleDarkMode = () => setIsDarkMode(!isDarkMode);

  const desktopIcons = [
    { id: 'about', label: 'Sobre Mim', type: 'text' },
    { id: 'projects', label: 'Meus Projetos', type: 'github' },
    { id: 'contact', label: 'Contato', type: 'folder' },
    { id: 'computer', label: 'Meu Computador', type: 'computer' }
  ];

  const handleIconDoubleClick = (iconId) => {
    // Check if window is already open
    const existingWindow = windows.find(w => w.id === iconId);
    if (existingWindow) {
      focusWindow(iconId);
      return;
    }

    const iconInfo = desktopIcons.find(i => i.id === iconId);
    if (!iconInfo) return;

    const newWindow = {
      id: iconId,
      title: iconInfo.label,
      zIndex: nextZIndex,
      type: iconInfo.type
    };

    setWindows([...windows, newWindow]);
    setActiveWindowId(iconId);
    setNextZIndex(nextZIndex + 1);
  };

  const closeWindow = (id) => {
    setWindows(windows.filter(w => w.id !== id));
    if (activeWindowId === id) {
      setActiveWindowId(null);
    }
  };

  const focusWindow = (id) => {
    setWindows(windows.map(w => {
      if (w.id === id) {
        return { ...w, zIndex: nextZIndex };
      }
      return w;
    }));
    setActiveWindowId(id);
    setNextZIndex(nextZIndex + 1);
  };

  const renderWindowContent = (type) => {
    switch (type) {
      case 'github':
        // Replace 'vinil' with the actual github username if needed
        return <GitHubProjects username="VeniLima" />;
      case 'text':
        return (
          <div className="win95-border-inset" style={{ padding: '10px', height: '100%', backgroundColor: 'var(--win-lighter)' }}>
            <h3>Olá! Bem-vindo ao meu portfólio.</h3>
            <p>Sou um desenvolvedor apaixonado por tecnologia clássica e web moderna.</p>
            <p>Use os ícones na área de trabalho para navegar pelos meus projetos e informações.</p>
          </div>
        );
      case 'folder':
        return (
          <div className="win95-border-inset" style={{ padding: '10px', height: '100%', backgroundColor: 'var(--win-lighter)' }}>
            <p>Email: contato@exemplo.com</p>
            <p>LinkedIn: /in/vinil</p>
          </div>
        );
      case 'computer':
        return (
          <div className="win95-border-inset" style={{ padding: '10px', height: '100%', backgroundColor: 'var(--win-lighter)' }}>
            <p>Disco Local (C:)</p>
            <p>Capacidade: 500GB</p>
            <p>Espaço Livre: 10GB (Precisa limpar!)</p>
          </div>
        );
      default:
        return <div>Conteúdo Vazio</div>;
    }
  };

  return (
    <div className="app-container">
      <div className="desktop-area">
        {/* Render Desktop Icons */}
        <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', flexWrap: 'wrap', height: '100%' }}>
          {desktopIcons.map(icon => (
            <Icon 
              key={icon.id}
              id={icon.id}
              label={icon.label}
              iconType={icon.type}
              onDoubleClick={handleIconDoubleClick}
            />
          ))}
        </div>

        {/* Render Open Windows */}
        {windows.map((win, index) => (
          <Window
            key={win.id}
            id={win.id}
            title={win.title}
            zIndex={win.zIndex}
            onClose={closeWindow}
            onClick={focusWindow}
            initialX={50 + (index * 30)}
            initialY={50 + (index * 30)}
          >
            {renderWindowContent(win.type)}
          </Window>
        ))}
      </div>
      
      <Taskbar 
        openWindows={windows} 
        activeWindowId={activeWindowId}
        onWindowClick={focusWindow}
        isDarkMode={isDarkMode}
        toggleDarkMode={toggleDarkMode}
      />
    </div>
  );
};

export default Desktop;
