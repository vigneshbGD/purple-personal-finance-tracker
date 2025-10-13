import React from 'react';
import { View, User } from '../types';
import Icon from './common/Icon';

interface SidebarProps {
  user: User;
  view: View;
  setView: (view: View) => void;
  onLock: () => void;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

const NavItem: React.FC<{
  icon: React.ComponentProps<typeof Icon>['name'];
  label: string;
  isActive: boolean;
  onClick: () => void;
}> = ({ icon, label, isActive, onClick }) => {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors duration-200 ${
        isActive ? 'bg-primary-600 text-white' : 'text-primary-300 hover:bg-primary-800 hover:text-primary-100'
      }`}
    >
      <Icon name={icon} className="w-6 h-6" />
      <span className="font-semibold">{label}</span>
    </button>
  );
};

const Sidebar: React.FC<SidebarProps> = ({ user, view, setView, onLock, isOpen, setIsOpen }) => {
  
  const getInitials = (name: string) => {
    const names = name.split(' ');
    return names.map(n => n[0]).join('').toUpperCase();
  };

  const handleSetView = (newView: View) => {
    setView(newView);
    setIsOpen(false); // Close sidebar on mobile after navigation
  }

  const sidebarContent = (
    <div className="flex flex-col h-full p-4 bg-primary-900 border-r border-primary-800">
        <div className="flex items-center gap-2 mb-8 px-2">
            <Icon name="piggy-bank" className="w-8 h-8 text-primary-400" />
            <h1 className="text-xl font-bold text-white">Purple Finance</h1>
        </div>

        <div className="flex items-center gap-3 p-2 mb-8 rounded-lg bg-primary-800/50">
            <div className="w-10 h-10 rounded-full bg-primary-700 flex items-center justify-center text-sm font-bold text-primary-200">
                {getInitials(user.name)}
            </div>
            <div>
                <p className="font-semibold text-white">{user.name}</p>
                <p className="text-xs text-primary-300">{user.email}</p>
            </div>
        </div>
      
      <nav className="flex-1 space-y-2">
        <NavItem icon="dashboard" label="Dashboard" isActive={view === View.DASHBOARD} onClick={() => handleSetView(View.DASHBOARD)} />
        <NavItem icon="list" label="Transactions" isActive={view === View.TRANSACTIONS} onClick={() => handleSetView(View.TRANSACTIONS)} />
        <NavItem icon="repeat" label="Recurring" isActive={view === View.RECURRING} onClick={() => handleSetView(View.RECURRING)} />
        <NavItem icon="wallet" label="Accounts" isActive={view === View.ACCOUNTS} onClick={() => handleSetView(View.ACCOUNTS)} />
        <NavItem icon="target" label="Budgets" isActive={view === View.BUDGETS} onClick={() => handleSetView(View.BUDGETS)} />
        <NavItem icon="edit" label="Categories" isActive={view === View.CATEGORIES} onClick={() => handleSetView(View.CATEGORIES)} />
        <NavItem icon="settings" label="Settings" isActive={view === View.SETTINGS} onClick={() => handleSetView(View.SETTINGS)} />
      </nav>

      <div className="mt-auto">
        <button
          onClick={onLock}
          className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors duration-200 text-primary-300 hover:bg-primary-800 hover:text-primary-100"
        >
          <Icon name="lock" className="w-6 h-6" />
          <span className="font-semibold">Lock</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Sidebar */}
      <div className={`fixed inset-0 z-40 transition-transform transform lg:hidden ${isOpen ? 'translate-x-0' : '-translate-x-full'}`} >
        <div className="absolute inset-0 bg-black/60" onClick={() => setIsOpen(false)}></div>
        <div className="relative w-72 h-full">
            {sidebarContent}
        </div>
      </div>
      {/* Desktop Sidebar */}
      <div className="hidden lg:block lg:w-64 lg:flex-shrink-0 h-full">
        {sidebarContent}
      </div>
    </>
  );
};

export default Sidebar;