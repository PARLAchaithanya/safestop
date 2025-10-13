import React from 'react';
import { XIcon, LocationMarkerIcon } from './icons';

interface DirectionsViewProps {
  destination: string;
  onCancel: () => void;
}

const DirectionsView: React.FC<DirectionsViewProps> = ({ destination, onCancel }) => {
  return (
    <div className="absolute inset-0 bg-white z-[100] flex flex-col p-6 animate-fade-in">
      <div className="flex justify-between items-center mb-6 flex-shrink-0">
        <h2 className="text-xl font-bold text-gray-800">Navigation</h2>
        <button
          onClick={onCancel}
          className="p-2 text-gray-500 hover:text-gray-800 hover:bg-gray-100 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          aria-label="Cancel navigation"
        >
          <XIcon className="w-6 h-6" />
        </button>
      </div>

      <div className="flex-grow flex flex-col items-center justify-center text-center">
        <div className="relative mb-6">
          <LocationMarkerIcon className="w-24 h-24 text-blue-500" />
          <div className="absolute inset-0 flex items-center justify-center">
             <div className="w-32 h-32 border-4 border-blue-200 rounded-full animate-ping-slow"></div>
          </div>
        </div>
        <p className="text-lg text-gray-600">Starting route to...</p>
        <h3 className="text-2xl font-bold text-gray-900 mt-2">{destination}</h3>

        <div className="mt-8 p-4 bg-blue-50 rounded-lg text-blue-800">
            <p className="font-semibold">Turn-by-turn directions would appear here.</p>
        </div>
      </div>

      <button
        onClick={onCancel}
        className="w-full mt-auto py-4 bg-red-500 text-white font-bold rounded-xl shadow-md hover:bg-red-600 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-400 flex-shrink-0"
      >
        Cancel Navigation
      </button>

      <style>
        {`
            @keyframes fade-in {
                0% { opacity: 0; transform: scale(0.95); }
                100% { opacity: 1; transform: scale(1); }
            }
            .animate-fade-in { animation: fade-in 0.3s ease-out forwards; }

            @keyframes ping-slow {
                0% {
                    transform: scale(0.5);
                    opacity: 0.7;
                }
                100% {
                    transform: scale(1.5);
                    opacity: 0;
                }
            }
            .animate-ping-slow { animation: ping-slow 2s cubic-bezier(0, 0, 0.2, 1) infinite; }
        `}
      </style>
    </div>
  );
};

export default DirectionsView;