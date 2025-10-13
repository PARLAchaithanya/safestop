import React from 'react';
import { LocationMarkerIcon, ListIcon, BellIcon, UserIcon } from './icons';

interface NavItemProps {
    icon: (active: boolean) => React.ReactNode;
    label: string;
    active: boolean;
    onClick: () => void;
}

const NavItem: React.FC<NavItemProps> = ({ icon, label, active, onClick }) => {
    return (
        <button onClick={onClick} className="flex flex-col items-center justify-center space-y-1 w-20 py-2 rounded-lg transition-colors hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500/50">
            {icon(active)}
            <span className={`text-xs font-medium ${active ? 'text-blue-600' : 'text-gray-500'}`}>{label}</span>
        </button>
    );
};

interface BottomNavProps {
    activeTab: string;
    onTabClick: (tab: string) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onTabClick }) => {
    const tabs = ['Home', 'List View', 'Alerts', 'Profile'];

    const getIcon = (label: string) => (active: boolean) => {
        const className = `h-6 w-6 transition-colors ${active ? 'text-blue-600' : 'text-gray-500'}`;
        switch (label) {
            case 'Home':
                return <LocationMarkerIcon className={className} />;
            case 'List View':
                return <ListIcon className={className} />;
            case 'Alerts':
                return <BellIcon className={className} />;
            case 'Profile':
                return <UserIcon className={className} />;
            default:
                return null;
        }
    };

    return (
        <nav className="w-full bg-white/70 backdrop-blur-sm border-t border-gray-200 py-1 flex-shrink-0">
            <div className="flex justify-around items-center">
                {tabs.map((tab) => (
                    <NavItem 
                        key={tab}
                        icon={getIcon(tab)}
                        label={tab}
                        active={activeTab === tab}
                        onClick={() => onTabClick(tab)}
                    />
                ))}
            </div>
        </nav>
    );
};

export default BottomNav;