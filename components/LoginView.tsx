import React, { useState } from 'react';

interface LoginViewProps {
    onLogin: (name: string, phone: string) => void;
    logActivity: (type: string, data: Record<string, any>) => void;
}

const LoginView: React.FC<LoginViewProps> = ({ onLogin, logActivity }) => {
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');

    const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        // Remove all non-digit characters and limit to 10 digits
        const input = e.target.value.replace(/\D/g, '').substring(0, 10);
        setPhone(input);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Final validation before login
        if (name && phone.length === 10) {
            logActivity('Login', { name, phone });
            onLogin(name, phone);
        }
    };

    const isFormValid = name.trim() !== '' && phone.length === 10;

    return (
        <div className="h-full w-full flex flex-col justify-center items-center p-8 bg-gray-50">
             <div className="flex items-center gap-3 mb-8">
                <img src="https://res.cloudinary.com/dsiwumpo7/image/upload/v1760088971/safestop_pqre9x.jpg" alt="SafeStop Logo" className="h-10 w-10 object-contain" />
                <span className="text-4xl font-bold text-gray-800">SafeStop</span>
            </div>

            <p className="text-gray-600 text-center mb-10">Welcome! Please enter your details to continue.</p>
            
            <form onSubmit={handleSubmit} className="w-full max-w-sm space-y-6">
                <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                        Full Name
                    </label>
                    <input
                        type="text"
                        id="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="John Doe"
                        className="w-full bg-white border border-gray-300 rounded-xl py-3 px-4 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                        aria-label="Full Name"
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
                        onChange={handlePhoneChange}
                        placeholder="1234567890"
                        className="w-full bg-white border border-gray-300 rounded-xl py-3 px-4 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                        aria-label="Phone Number"
                    />
                </div>
                
                <button
                    type="submit"
                    className="w-full py-4 mt-4 bg-blue-600 text-white font-bold rounded-xl shadow-md hover:bg-blue-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 disabled:cursor-not-allowed"
                    disabled={!isFormValid}
                >
                    Login
                </button>
            </form>
        </div>
    );
};

export default LoginView;
