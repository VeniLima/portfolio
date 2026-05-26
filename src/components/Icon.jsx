import React from 'react';
import { Folder, Monitor, FileText, Code, File } from 'lucide-react';
import './Icon.css';

const Icon = ({ id, label, iconType, onDoubleClick }) => {
  const getIcon = () => {
    const iconProps = { size: 40, color: 'currentColor' };
    switch(iconType) {
      case 'folder': return <Folder {...iconProps} fill="var(--win-blue)" color="#000" />;
      case 'computer': return <Monitor {...iconProps} color="#000" />;
      case 'text': return <FileText {...iconProps} color="#000" />;
      case 'github': return <Code {...iconProps} color="#000" />;
      default: return <File {...iconProps} color="#000" />;
    }
  };

  return (
    <div className="desktop-icon" onDoubleClick={() => onDoubleClick(id)}>
      <div className="icon-graphic">{getIcon()}</div>
      <div className="icon-label">{label}</div>
    </div>
  );
};

export default Icon;
