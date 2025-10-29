
import React, { useEffect, useRef } from 'react';
import { XIcon } from './icons';
import { Toilet } from './ListView';

// Make TypeScript aware of the Leaflet global object
declare var L: any;

interface DirectionsViewProps {
  destinationToilet: Toilet;
  onCancel: () => void;
}

const DirectionsView: React.FC<DirectionsViewProps> = ({ destinationToilet, onCancel }) => {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const instructionsContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<any>(null);

  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    // Hardcoded user location for demo
    const userLocation: [number, number] = [12.9716, 77.5946];
    const destinationLocation: [number, number] = [destinationToilet.position.lat, destinationToilet.position.lng];

    const map = L.map(mapContainerRef.current).setView(userLocation, 14);
    mapRef.current = map;
    
    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
    }).addTo(map);

    const routingControl = L.Routing.control({
      waypoints: [
        L.latLng(userLocation[0], userLocation[1]),
        L.latLng(destinationLocation[0], destinationLocation[1])
      ],
      routeWhileDragging: false,
      show: true,
      addWaypoints: false,
      draggableWaypoints: false,
      fitSelectedRoutes: true,
      showAlternatives: false,
      lineOptions: {
        styles: [{ color: '#2563eb', opacity: 0.8, weight: 6 }]
      },
      createMarker: function(i: number, waypoint: any, n: number) {
        const isStart = i === 0;
        const iconHtml = isStart 
          ? `<div class="w-6 h-6 bg-blue-500 rounded-full border-4 border-white shadow-md"></div>`
          : `<div class="w-8 h-8 bg-green-500 rounded-full shadow-lg flex items-center justify-center"><svg class="h-4 w-4 text-white" viewBox="0 0 24 24" fill="currentColor"><path d="M20 0H4C2.9 0 2 0.9 2 2V6H22V2C22 0.9 21.1 0 20 0Z" /><path d="M17 8H3V15C3 19.97 7.03 24 12 24C16.97 24 21 19.97 21 15V8H17Z" /></svg></div>`;
        
        const markerIcon = L.divIcon({
          html: iconHtml,
          className: '',
          iconSize: isStart ? [24, 24] : [32, 32],
          iconAnchor: isStart ? [12, 12] : [16, 16],
        });
        
        const marker = L.marker(waypoint.latLng, { icon: markerIcon });
        
        const popupText = isStart ? "Your Location" : destinationToilet.name;
        marker.bindPopup(`<b>${popupText}</b>`);

        return marker;
      }
    }).addTo(map);

    const controlContainer = routingControl.getContainer();
    if (instructionsContainerRef.current && controlContainer) {
        // Hide the form for editing waypoints, as we only want to display instructions.
        const form = controlContainer.querySelector('form');
        if (form) {
          form.style.display = 'none';
        }
        instructionsContainerRef.current.appendChild(controlContainer);
    }

    return () => {
      map.remove();
      mapRef.current = null;
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [destinationToilet]);

  return (
    <div className="absolute inset-0 bg-white z-[100] flex flex-col animate-slide-in-from-bottom">
      <header className="flex-shrink-0 p-4 flex justify-between items-center border-b border-gray-200">
        <div>
          <p className="text-sm text-gray-500">Route to</p>
          <h2 className="text-lg font-bold text-gray-800">{destinationToilet.name}</h2>
        </div>
        <button
          onClick={onCancel}
          className="p-2 text-gray-500 hover:text-gray-800 hover:bg-gray-100 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          aria-label="Cancel navigation"
        >
          <XIcon className="w-6 h-6" />
        </button>
      </header>
      
      <div ref={mapContainerRef} className="flex-grow w-full h-1/2" />
      
      <div ref={instructionsContainerRef} className="flex-shrink-0 h-1/2 bg-white shadow-[0_-10px_15px_-3px_rgba(0,0,0,0.1)] rounded-t-2xl overflow-hidden" />

      <style>
        {`
            @keyframes slide-in-from-bottom {
                0% { transform: translateY(100%); }
                100% { transform: translateY(0); }
            }
            .animate-slide-in-from-bottom { animation: slide-in-from-bottom 0.3s ease-out forwards; }
        `}
      </style>
    </div>
  );
};

export default DirectionsView;
