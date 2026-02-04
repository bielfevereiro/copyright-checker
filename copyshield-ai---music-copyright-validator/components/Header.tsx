
import React from 'react';
import { View } from '../types';

interface HeaderProps {
  onNavigate: (view: View) => void;
  currentView: View;
}

const Header: React.FC<HeaderProps> = ({ onNavigate, currentView }) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex justify-between items-center glass border-b border-white/5">
      <div 
        className="flex items-center gap-2 cursor-pointer group"
        onClick={() => onNavigate('home')}
      >
        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/20 group-hover:scale-110 transition-transform">
          <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
          </svg>
        </div>
        <span className="text-xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
          CopyShield <span className="text-indigo-400">AI</span>
        </span>
      </div>
      <nav className="hidden md:flex gap-8 text-sm font-medium text-slate-400">
        <button 
          onClick={() => onNavigate('about')} 
          className={`hover:text-white transition-colors ${currentView === 'about' ? 'text-white' : ''}`}
        >
          About
        </button>
        <button 
          onClick={() => onNavigate('home')} 
          className={`hover:text-white transition-colors ${currentView === 'home' ? 'text-white' : ''}`}
        >
          How it works
        </button>
        <button 
          onClick={() => onNavigate('contact')} 
          className={`hover:text-white transition-colors ${currentView === 'contact' ? 'text-white' : ''}`}
        >
          Support
        </button>
      </nav>
      <button className="px-4 py-2 bg-white text-black text-sm font-bold rounded-full hover:bg-slate-200 transition-all active:scale-95">
        Get API Access
      </button>
    </header>
  );
};

export default Header;
