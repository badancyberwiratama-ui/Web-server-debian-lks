
import React from 'react';

interface TerminalProps {
  children: React.ReactNode;
  title?: string;
}

const Terminal: React.FC<TerminalProps> = ({ children, title = "debian-server: ~" }) => {
  return (
    <div className="w-full max-w-3xl mx-auto overflow-hidden rounded-lg border border-gray-700 bg-[#0f1115] shadow-2xl terminal-glow">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2 bg-[#1e2229] border-b border-gray-700">
        <div className="flex space-x-2">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <div className="w-3 h-3 rounded-full bg-green-500" />
        </div>
        <div className="text-xs text-gray-400 font-mono">{title}</div>
        <div className="w-12" /> {/* Spacer */}
      </div>
      
      {/* Content */}
      <div className="p-6 font-mono relative">
        <div className="scanline" />
        {children}
      </div>
    </div>
  );
};

export default Terminal;
