import React from 'react';
import { Toilet, ToiletListItem } from './ListView';
import { BookmarkIcon } from './icons';

interface FavoritesViewProps {
  savedToilets: Toilet[];
  onNavigateTo: (toilet: Toilet) => void;
  onToggleSave: (id: number) => void;
  savedToiletIds: number[];
}

const FavoritesView: React.FC<FavoritesViewProps> = ({ savedToilets, onNavigateTo, onToggleSave, savedToiletIds }) => {
  return (
    <div className="h-full">
      <h2 className="text-xl font-bold text-gray-800 mb-4">My Favorites</h2>
      {savedToilets.length > 0 ? (
        <div className="flex flex-col gap-3">
          {savedToilets.map(toilet => (
            <ToiletListItem
              key={toilet.id}
              toilet={toilet}
              onGetDirections={() => onNavigateTo(toilet)}
              onToggleSave={onToggleSave}
              isSaved={savedToiletIds.includes(toilet.id)}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center text-center h-4/5 text-gray-500">
            <BookmarkIcon className="w-20 h-20 mb-4 text-gray-300" isSaved={false} />
            <h3 className="text-lg font-bold text-gray-700">No Favorites Yet</h3>
            <p className="text-sm">Tap the bookmark icon on a toilet to save it here.</p>
        </div>
      )}
    </div>
  );
};

export default FavoritesView;