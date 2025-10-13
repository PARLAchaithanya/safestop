import React from 'react';
import { TicketIcon, PencilIcon } from './icons';

interface ActionButtonProps {
    icon: React.ReactNode;
    label: string;
    onClick?: () => void;
}

const ActionButton: React.FC<ActionButtonProps> = ({ icon, label, onClick }) => {
    return (
        <button onClick={onClick} className="flex flex-col items-center justify-center space-y-2 bg-gray-100/80 hover:bg-gray-200/80 transition-colors duration-200 rounded-2xl p-4 w-full h-24 text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500">
            {icon}
            <span className="text-sm font-medium">{label}</span>
        </button>
    );
}

interface ActionButtonsComponentProps {
    onNavigate: (view: string) => void;
}

const ActionButtons: React.FC<ActionButtonsComponentProps> = ({ onNavigate }) => {
    return (
        <div className="grid grid-cols-3 gap-4">
            <ActionButton 
                icon={<img src="https://res.cloudinary.com/dsiwumpo7/image/upload/v1760088971/safestop_pqre9x.jpg" alt="Nearest Toilet" className="h-7 w-7 object-contain" />} 
                label="Nearest Toilet" 
                onClick={() => onNavigate('List View')} 
            />
            <ActionButton 
                icon={<TicketIcon className="h-7 w-7 text-gray-500" />} 
                label="Coupons"
                onClick={() => onNavigate('Coupons')} 
            />
            <ActionButton 
                icon={<PencilIcon className="h-7 w-7 text-gray-500" />} 
                label="Report Issue"
                onClick={() => onNavigate('Report Issue')} 
            />
        </div>
    );
};

export default ActionButtons;