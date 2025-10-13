import React from 'react';
import { UserCircleIcon } from './icons';

interface HeaderProps {
  onNavigate: (view: string) => void;
}

const Header: React.FC<HeaderProps> = ({ onNavigate }) => {
  return (
    <header className="flex justify-between items-center px-6 pt-8 pb-4 flex-shrink-0">
      <div className="flex items-center gap-3">
        <img src="https://res.cloudinary.com/dsiwumpo7/image/upload/v1760088971/safestop_pqre9x.jpg" alt="SafeStop Logo" className="h-8 w-8 object-contain" />
        <span className="text-2xl font-bold text-gray-800">SafeStop</span>
      </div>
      <button 
        onClick={() => onNavigate('Profile')} 
        className="focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 rounded-full"
        aria-label="Open profile"
      >
        <UserCircleIcon className="h-9 w-9" />
      </button>
    </header>
  );
};

export default Header;