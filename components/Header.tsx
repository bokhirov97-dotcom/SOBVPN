
import React from 'react';
import { ShieldCheckIcon } from './icons/ShieldCheckIcon';

interface HeaderProps {
  appName: string;
  isAuthenticated: boolean;
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ appName, isAuthenticated, onLogout }) => {
  return (
    <header className="bg-slate-900/50 backdrop-blur-sm border-b border-slate-700/50 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <ShieldCheckIcon className="h-8 w-8 text-blue-500" />
          <h1 className="text-2xl font-bold tracking-tight text-white">{appName}</h1>
        </div>
        {isAuthenticated && (
          <button 
            onClick={onLogout}
            className="px-4 py-2 text-sm font-medium text-gray-300 bg-slate-700/50 rounded-md hover:bg-red-500/50 hover:text-white transition-colors border border-slate-600/50"
          >
            Выйти
          </button>
        )}
      </div>
    </header>
  );
};

export default Header;
