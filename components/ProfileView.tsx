import React from 'react';
import { 
    UserCircleIcon, 
    UserIcon, 
    BookmarkIcon, 
    CreditCardIcon, 
    BellIcon, 
    QuestionMarkCircleIcon, 
    LogoutIcon,
    ChevronRightIcon,
    DocumentTextIcon
} from './icons';

interface ProfileListItemProps {
    icon: React.ComponentType<{ className?: string, isSaved?: boolean }>;
    label: string;
    iconBgColor: string;
    iconTextColor: string;
    isLogout?: boolean;
    onClick?: () => void;
}

const ProfileListItem: React.FC<ProfileListItemProps> = ({ icon: Icon, label, iconBgColor, iconTextColor, isLogout = false, onClick }) => (
    <button onClick={onClick} className="w-full flex items-center p-4 text-left hover:bg-gray-100 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50 disabled:opacity-50 disabled:hover:bg-transparent" disabled={!onClick}>
        <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-4 ${iconBgColor}`}>
            <Icon className={`w-6 h-6 ${iconTextColor}`} />
        </div>
        <span className={`flex-grow font-medium ${isLogout ? 'text-red-600' : 'text-gray-800'}`}>{label}</span>
        {!isLogout && <ChevronRightIcon className="w-5 h-5 text-gray-400" />}
    </button>
);

interface ProfileViewProps {
    userName: string;
    userPhone: string;
    onLogout: () => void;
    onNavigate: (view: string) => void;
}

const ProfileView: React.FC<ProfileViewProps> = ({ userName, userPhone, onLogout, onNavigate }) => {
    const profileItems = [
        { icon: UserIcon, label: 'Edit Profile', bgColor: 'bg-blue-100', textColor: 'text-blue-600', action: () => onNavigate('Edit Profile') },
        { icon: BookmarkIcon, label: 'My Favorites', bgColor: 'bg-yellow-100', textColor: 'text-yellow-600', action: () => onNavigate('My Favorites') },
        { icon: CreditCardIcon, label: 'Payment Methods', bgColor: 'bg-green-100', textColor: 'text-green-600', action: () => onNavigate('Payment Methods') },
        { icon: BellIcon, label: 'Notifications', bgColor: 'bg-purple-100', textColor: 'text-purple-600', action: () => onNavigate('Alerts') },
    ];
    
    const supportItems = [
        { icon: DocumentTextIcon, label: 'Activity Log', bgColor: 'bg-indigo-100', textColor: 'text-indigo-600', action: () => onNavigate('Activity Log') },
        { icon: QuestionMarkCircleIcon, label: 'Help & Support', bgColor: 'bg-gray-100', textColor: 'text-gray-600', action: () => onNavigate('Help & Support') },
        { icon: LogoutIcon, label: 'Logout', bgColor: 'bg-red-100', textColor: 'text-red-600', isLogout: true, action: onLogout },
    ]
    
    return (
        <div className="h-full flex flex-col">
            {/* User Info Section */}
            <div className="flex flex-col items-center pt-4 pb-8">
                <UserCircleIcon className="w-24 h-24 text-gray-300 mb-3" />
                <h2 className="text-2xl font-bold text-gray-800">{userName}</h2>
                <p className="text-md text-gray-500 mt-1">{userPhone}</p>
            </div>

            {/* Profile Options */}
            <div className="flex flex-col gap-4">
                <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
                     {profileItems.map((item, index) => (
                        <div key={item.label} className={index < profileItems.length - 1 ? "border-b border-gray-100" : ""}>
                             <ProfileListItem 
                                icon={item.icon}
                                label={item.label}
                                iconBgColor={item.bgColor}
                                iconTextColor={item.textColor}
                                onClick={(item as any).action}
                            />
                        </div>
                    ))}
                </div>

                <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
                     {supportItems.map((item, index) => (
                        <div key={item.label} className={index < supportItems.length - 1 ? "border-b border-gray-100" : ""}>
                             <ProfileListItem 
                                icon={item.icon}
                                label={item.label}
                                iconBgColor={item.bgColor}
                                iconTextColor={item.textColor}
                                isLogout={item.isLogout}
                                onClick={item.action}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ProfileView;
