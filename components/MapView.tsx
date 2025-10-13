import React, { useState } from 'react';
import { ToiletIcon, StarIcon, DirectionsIcon, XIcon, ArrowsPointingInIcon } from './icons';
import { Toilet } from './ListView'; // Re-use Toilet type for consistency

// --- Data and Types ---
// mockToilets is now managed by App.tsx

const statusStyles = {
    'Available': { text: 'text-green-700', bg: 'bg-green-100', dot: 'bg-green-500', pin: 'bg-green-500' },
    'Needs Cleaning': { text: 'text-yellow-700', bg: 'bg-yellow-100', dot: 'bg-yellow-500', pin: 'bg-yellow-500' },
    'Occupied': { text: 'text-red-700', bg: 'bg-red-100', dot: 'bg-red-500', pin: 'bg-red-500' },
};

// --- Sub-components ---

const StarRating: React.FC<{ rating: number }> = ({ rating }) => (
    <div className="flex items-center">
        {[...Array(5)].map((_, i) => (
            <StarIcon key={i} className={`h-4 w-4 ${rating > i ? 'text-yellow-400' : 'text-gray-300'}`} />
        ))}
        <span className="text-xs text-gray-500 ml-1.5">{rating.toFixed(1)}</span>
    </div>
);

const ToiletInfoCard: React.FC<{ toilet: Toilet; onClose: () => void; onGetDirections: () => void; }> = ({ toilet, onClose, onGetDirections }) => {
    const styles = statusStyles[toilet.status];

    return (
        <div 
            className="absolute z-20 p-4 bg-white rounded-2xl shadow-lg w-56 transform -translate-x-1/2 -translate-y-full -mt-4 animate-fade-in-up"
            style={{ top: toilet.position.top, left: toilet.position.left }}
            onClick={(e) => e.stopPropagation()} // Prevent map click from closing when card is clicked
        >
            {/* Caret pointing down */}
            <div className="absolute left-1/2 -translate-x-1/2 bottom-0 w-4 h-4 -mb-2 transform rotate-45 bg-white"></div>
            
            <button onClick={onClose} className="absolute top-2 right-2 p-1 text-gray-400 hover:text-gray-600 focus:outline-none" aria-label="Close info card">
                <XIcon className="w-4 h-4" />
            </button>
            
            <h3 className="font-bold text-gray-800 text-md pr-4">{toilet.name}</h3>
            <div className="flex items-center justify-between mt-2">
                <StarRating rating={toilet.rating} />
                <div className={`flex items-center gap-1.5 text-xs font-medium px-2 py-0.5 rounded-full ${styles.bg} ${styles.text}`}>
                    <div className={`w-1.5 h-1.5 rounded-full ${styles.dot}`}></div>
                    {toilet.status}
                </div>
            </div>
            <button 
                onClick={onGetDirections}
                className="mt-4 w-full flex items-center justify-center gap-2 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-400">
                <DirectionsIcon className="h-5 w-5" />
                <span className="text-sm font-semibold">Directions</span>
            </button>
        </div>
    );
};

interface MapPinProps {
    toilet: Toilet;
    onClick: () => void;
    isSelected: boolean;
}

const MapPin: React.FC<MapPinProps> = ({ toilet, onClick, isSelected }) => {
    const pinColor = statusStyles[toilet.status].pin;
    const selectedClasses = isSelected ? 'scale-125 z-10' : 'hover:scale-110';

    return (
        <button
            className={`absolute transform -translate-x-1/2 -translate-y-1/2 transition-transform duration-200 focus:outline-none`}
            style={{ top: toilet.position.top, left: toilet.position.left }}
            onClick={(e) => {
                e.stopPropagation(); // Prevent the map's onClick from firing
                onClick();
            }}
            aria-label={`Show details for ${toilet.name}`}
        >
             <div className={`w-10 h-10 flex items-center justify-center ${selectedClasses} transition-transform`}>
                <div className={`absolute w-full h-full ${pinColor} rounded-full ${isSelected ? 'opacity-30 animate-ping-slow' : 'opacity-20'}`}></div>
                <div className={`w-8 h-8 ${pinColor} rounded-full shadow-lg flex items-center justify-center`}>
                    <ToiletIcon className="h-4 w-4 text-white" />
                </div>
            </div>
        </button>
    );
};

// --- Main Component ---

interface MapViewProps {
    onNavigateTo: (destination: string) => void;
    toilets: Toilet[];
}

const MapView: React.FC<MapViewProps> = ({ onNavigateTo, toilets }) => {
    const [selectedToilet, setSelectedToilet] = useState<Toilet | null>(null);
    const [isFullScreen, setIsFullScreen] = useState(false);

    const handleMapClick = () => {
        if (isFullScreen) {
            setSelectedToilet(null);
        } else {
            setIsFullScreen(true);
        }
    };
    
    const containerClasses = isFullScreen
        ? 'absolute inset-0 w-full h-full rounded-none z-50 cursor-default'
        : 'relative h-64 rounded-2xl cursor-pointer';

    return (
        <div 
            className={`${containerClasses} bg-slate-100 overflow-hidden transition-all duration-300`} 
            onClick={handleMapClick}
        >
             {isFullScreen && (
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        setIsFullScreen(false);
                    }}
                    className="absolute top-6 right-6 z-50 p-2 bg-white/80 rounded-full text-gray-700 backdrop-blur-sm hover:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    aria-label="Collapse map"
                >
                    <ArrowsPointingInIcon className="w-6 h-6" />
                </button>
            )}

            {/* Faint map lines */}
            <div className="absolute top-1/2 left-1/2 w-[200%] h-px bg-gray-300/70 -translate-x-1/2 -translate-y-1/2 rotate-45"></div>
            <div className="absolute top-1/2 left-1/2 w-[200%] h-px bg-gray-300/70 -translate-x-1/2 -translate-y-1/2 -rotate-[60deg]"></div>
            <div className="absolute top-1/2 left-1/2 w-[200%] h-px bg-gray-300/70 -translate-x-1/2 -translate-y-1/2 rotate-12"></div>

            {/* User Location */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                <div className="w-6 h-6 bg-blue-500 rounded-full border-4 border-white shadow-md animate-pulse"></div>
            </div>
            
            {/* Toilet Pins */}
            {toilets.map(toilet => (
                <MapPin 
                    key={toilet.id} 
                    toilet={toilet}
                    onClick={() => setSelectedToilet(toilet)}
                    isSelected={selectedToilet?.id === toilet.id}
                />
            ))}

            {/* Info Card */}
            {selectedToilet && (
              <ToiletInfoCard 
                toilet={selectedToilet} 
                onClose={() => setSelectedToilet(null)} 
                onGetDirections={() => onNavigateTo(selectedToilet.name)}
              />
            )}


            {/* Add custom animations for the info card */}
            <style>
                {`
                @keyframes fade-in-up {
                    0% {
                        opacity: 0;
                        transform: translate(-50%, -90%);
                    }
                    100% {
                        opacity: 1;
                        transform: translate(-50%, -100%);
                    }
                }
                .animate-fade-in-up {
                    animation: fade-in-up 0.2s ease-out forwards;
                }

                @keyframes ping-slow {
                    75%, 100% {
                      transform: scale(1.5);
                      opacity: 0;
                    }
                }
                .animate-ping-slow {
                    animation: ping-slow 1.5s cubic-bezier(0, 0, 0.2, 1) infinite;
                }
                `}
            </style>
        </div>
    );
};

export default MapView;