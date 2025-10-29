import React, { useState } from 'react';
import { ChevronLeftIcon, UserCircleIcon } from './icons';

interface EditProfileViewProps {
    userName: string;
    userPhone: string;
    onBack: () => void;
    logActivity: (type: string, data: Record<string, any>) => void;
}

const EditProfileView: React.FC<EditProfileViewProps> = ({ userName, userPhone, onBack, logActivity }) => {
    const [name, setName] = useState(userName);
    const [phone, setPhone] = useState(userPhone);

    const handleSaveChanges = () => {
        logActivity('Profile Update', {
            oldName: userName,
            newName: name,
            oldPhone: userPhone,
            newPhone: phone,
        });
        // In a real app, you would also update the parent state here
        onBack();
    };

    return (
        <div className="absolute inset-0 bg-white z-50 flex flex-col animate-slide-in">
            {/* Header */}
            <header className="flex items-center p-4 border-b border-gray-200 flex-shrink-0">
                <button 
                    onClick={onBack} 
                    className="p-2 rounded-full hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    aria-label="Go back to profile"
                >
                    <ChevronLeftIcon className="w-6 h-6 text-gray-700" />
                </button>
                <h2 className="text-xl font-bold text-gray-800 mx-auto">Edit Profile</h2>
                <div className="w-10"></div> {/* Spacer */}
            </header>

            {/* Content */}
            <main className="flex-grow p-6 space-y-8 overflow-y-auto">
                <div className="flex flex-col items-center">
                    <UserCircleIcon className="w-28 h-28 text-gray-300" />
                    <button className="mt-4 text-sm font-semibold text-blue-600 hover:text-blue-800">
                        Change Photo
                    </button>
                </div>
                
                <form className="space-y-6">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                            Full Name
                        </label>
                        <input
                            type="text"
                            id="name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full bg-gray-100/80 border-transparent rounded-xl py-3 px-4 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            required
                        />
                    </div>
                    <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                            Phone Number
                        </label>
                        <input
                            type="tel"
                            id="phone"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').substring(0, 10))}
                            placeholder="1234567890"
                            className="w-full bg-gray-100/80 border-transparent rounded-xl py-3 px-4 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            required
                        />
                    </div>
                </form>
            </main>

            {/* Footer Button */}
            <footer className="p-6 border-t border-gray-200 flex-shrink-0">
                <button
                    onClick={handleSaveChanges}
                    className="w-full py-4 bg-blue-600 text-white font-bold rounded-xl shadow-md hover:bg-blue-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                    Save Changes
                </button>
            </footer>
            <style>
            {`
                @keyframes slide-in {
                    0% { transform: translateX(100%); }
                    100% { transform: translateX(0); }
                }
                .animate-slide-in { animation: slide-in 0.3s ease-out forwards; }
            `}
            </style>
        </div>
    );
};

export default EditProfileView;
