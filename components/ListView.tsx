import React from 'react';
import { StarIcon, DirectionsIcon } from './icons';
import SearchBar from './SearchBar';

export interface Toilet {
  id: number;
  name: string;
  address: string;
  distance: string;
  rating: number;
  status: 'Available' | 'Needs Cleaning' | 'Occupied';
  position: { top: string; left: string };
}

const statusStyles = {
    'Available': { text: 'text-green-700', bg: 'bg-green-100', dot: 'bg-green-500' },
    'Needs Cleaning': { text: 'text-yellow-700', bg: 'bg-yellow-100', dot: 'bg-yellow-500' },
    'Occupied': { text: 'text-red-700', bg: 'bg-red-100', dot: 'bg-red-500' },
};

const StarRating: React.FC<{ rating: number }> = ({ rating }) => (
    <div className="flex items-center">
        {[...Array(5)].map((_, i) => (
            <StarIcon key={i} className={`h-4 w-4 ${rating > i ? 'text-yellow-400' : 'text-gray-300'}`} />
        ))}
        <span className="text-xs text-gray-500 ml-1.5">{rating.toFixed(1)}</span>
    </div>
);

const ToiletListItem: React.FC<{ toilet: Toilet, onGetDirections: () => void }> = ({ toilet, onGetDirections }) => {
    const styles = statusStyles[toilet.status] || statusStyles['Occupied'];

    return (
        <div className="flex items-center gap-4 bg-gray-50/80 p-4 rounded-2xl hover:bg-white hover:shadow-md transition-all duration-200">
            <div className="flex-grow">
                <div className="flex justify-between items-start">
                    <h3 className="font-bold text-gray-800 text-md">{toilet.name}</h3>
                    <p className="text-sm text-gray-500 whitespace-nowrap">{toilet.distance}</p>
                </div>
                <p className="text-sm text-gray-600 mt-1">{toilet.address}</p>
                <div className="flex items-center justify-between mt-3">
                    <StarRating rating={toilet.rating} />
                    <div className={`flex items-center gap-2 text-xs font-medium px-2.5 py-1 rounded-full ${styles.bg} ${styles.text}`}>
                        <div className={`w-2 h-2 rounded-full ${styles.dot}`}></div>
                        {toilet.status}
                    </div>
                </div>
            </div>
            <button 
              onClick={onGetDirections}
              aria-label={`Get directions to ${toilet.name}`}
              className="self-stretch flex items-center justify-center px-3 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-400">
                <DirectionsIcon className="h-6 w-6" />
            </button>
        </div>
    );
}

interface ListViewProps {
  onNavigateTo: (destination: string) => void;
  toilets: Toilet[];
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

const ListView: React.FC<ListViewProps> = ({ onNavigateTo, toilets, searchQuery, onSearchChange }) => {
    return (
        <div className="space-y-4">
            <h2 className="text-xl font-bold text-gray-800">Nearby Toilets</h2>
            <SearchBar value={searchQuery} onChange={onSearchChange} />
            <div className="flex flex-col gap-3">
                {toilets.length > 0 ? (
                    toilets.map(toilet => <ToiletListItem key={toilet.id} toilet={toilet} onGetDirections={() => onNavigateTo(toilet.name)} />)
                ) : (
                    <div className="text-center py-10 text-gray-500">
                        <p className="font-semibold">No results found</p>
                        <p className="text-sm">Try adjusting your search.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ListView;