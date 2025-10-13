import React from 'react';
import Icon from './common/Icon';
import { User } from '../types';

interface HeaderProps {
  onLock: () => void;
  user: User;
  onMenuClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onLock, user, onMenuClick }) => {
  const getInitials = (name: string) => {
    const names = name.split(' ');
    return names.map(n => n[0]).join('').toUpperCase();
  };

  return (
    <header className="bg-primary-900/80 backdrop-blur-sm sticky top-0 z-20 p-4 flex justify-between items-center border-b border-primary-800 flex-shrink-0">
      <div className="flex items-center gap-2">
        <button onClick={onMenuClick} className="p-2 -ml-2 rounded-full lg:hidden hover:bg-primary-800 transition-colors" aria-label="Open menu">
            <Icon name="menu" className="w-6 h-6 text-primary-300" />
        </button>
        <div className="hidden lg:flex items-center gap-2">
            <h1 className="text-xl font-bold text-white">Dashboard</h1>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
            <span className="text-sm text-primary-200 hidden sm:inline">{user.name}</span>
            <div className="w-8 h-8 rounded-full bg-primary-700 flex items-center justify-center text-sm font-bold text-primary-200">
                {getInitials(user.name)}
            </div>
        </div>
        <button
          onClick={onLock}
          className="p-2 rounded-full hover:bg-primary-800 transition-colors"
          aria-label="Lock application"
        >
          <Icon name="lock" className="w-5 h-5 text-primary-300" />
        </button>
      </div>
    </header>
  );
};

export default Header;