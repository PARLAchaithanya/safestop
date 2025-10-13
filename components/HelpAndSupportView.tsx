import React from 'react';
import { ChevronLeftIcon, QuestionMarkCircleIcon } from './icons';

interface HelpAndSupportViewProps {
    onBack: () => void;
}

const FAQItem: React.FC<{ question: string; children: React.ReactNode }> = ({ question, children }) => (
    <details className="group border-b border-gray-200 py-4">
        <summary className="flex justify-between items-center font-medium text-gray-800 cursor-pointer list-none">
            {question}
            <span className="transition-transform duration-300 transform group-open:rotate-90">
                <svg className="w-5 h-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
            </span>
        </summary>
        <div className="mt-4 text-gray-600 text-sm leading-relaxed">
            {children}
        </div>
    </details>
);

const HelpAndSupportView: React.FC<HelpAndSupportViewProps> = ({ onBack }) => {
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
                <h2 className="text-xl font-bold text-gray-800 mx-auto">Help & Support</h2>
                <div className="w-10"></div> {/* Spacer */}
            </header>

            {/* Content */}
            <main className="flex-grow p-6 overflow-y-auto">
                <h3 className="text-lg font-bold text-gray-800 mb-4">Frequently Asked Questions</h3>
                <div className="bg-white rounded-2xl">
                    <FAQItem question="How do I report an issue with a toilet?">
                        <p>You can report an issue directly from the home screen by tapping the "Report Issue" button. Select the location, type of issue, and add any optional details or photos.</p>
                    </FAQItem>
                    <FAQItem question="Are the toilet statuses updated in real-time?">
                        <p>Toilet statuses are updated based on user reports and data from our partners. While we strive for real-time accuracy, there may be slight delays. Always check the latest status before your visit.</p>
                    </FAQItem>
                    <FAQItem question="How do I use a coupon?">
                        <p>Navigate to the "Coupons" tab from the home screen. Find a coupon you'd like to use and tap the "Redeem" button when you are at the location to show it to the cashier.</p>
                    </FAQItem>
                     <FAQItem question="Can I add a new toilet location?">
                        <p>Currently, users cannot add new locations directly. However, you can use the "Report Issue" feature with the "Other" category to suggest a new location, and our team will review it.</p>
                    </FAQItem>
                </div>
            </main>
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

export default HelpAndSupportView;