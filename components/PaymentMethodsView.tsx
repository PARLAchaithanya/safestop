import React from 'react';
import { ChevronLeftIcon, UpiIcon, CashIcon } from './icons';

interface PaymentMethodsViewProps {
    onBack: () => void;
}

const PaymentMethodItem: React.FC<{
    icon: React.ComponentType<{ className?: string }>;
    title: string;
    subtitle: string;
    actionText?: string;
    onAction?: () => void;
}> = ({ icon: Icon, title, subtitle, actionText, onAction }) => (
    <div className="flex items-center p-4 rounded-2xl bg-gray-100/80">
        <div className="p-3 bg-white rounded-full mr-4">
            <Icon className="w-6 h-6 text-gray-600" />
        </div>
        <div className="flex-grow">
            <p className="font-bold text-gray-800">{title}</p>
            <p className="text-sm text-gray-500">{subtitle}</p>
        </div>
        {actionText && onAction && (
             <button onClick={onAction} className="text-xs font-semibold text-red-500 hover:text-red-700">
                {actionText}
            </button>
        )}
    </div>
);

const PaymentMethodsView: React.FC<PaymentMethodsViewProps> = ({ onBack }) => {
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
                <h2 className="text-xl font-bold text-gray-800 mx-auto">Payment Methods</h2>
                <div className="w-10"></div> {/* Spacer */}
            </header>

            {/* Content */}
            <main className="flex-grow p-6 space-y-8 overflow-y-auto">
                {/* UPI Section */}
                <div>
                    <h3 className="text-md font-semibold text-gray-700 mb-3">UPI</h3>
                     <div className="space-y-3">
                         <PaymentMethodItem
                            icon={UpiIcon}
                            title="UPI"
                            subtitle="Pay through UPI"
                        />
                    </div>
                </div>
                
                 {/* Other Options Section */}
                <div>
                    <h3 className="text-md font-semibold text-gray-700 mb-3">Other Options</h3>
                     <div className="space-y-3">
                        <PaymentMethodItem
                            icon={CashIcon}
                            title="Cash"
                            subtitle="Pay at the location"
                        />
                    </div>
                </div>
            </main>

            <footer className="p-6 border-t border-gray-200 flex-shrink-0">
                 <button
                    onClick={onBack}
                    className="w-full py-4 bg-blue-600 text-white font-bold rounded-xl shadow-md hover:bg-blue-700 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                    Done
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

export default PaymentMethodsView;