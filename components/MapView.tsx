

import React, { useEffect, useRef } from 'react';
import { Toilet } from './ListView';

// Make TypeScript aware of the Leaflet global object from the CDN
declare var L: any;

// --- Data and Types ---
const statusStyles = {
    'Available': { text: 'text-green-700', bg: 'bg-green-100', dot: 'bg-green-500', pin: 'bg-green-500' },
    'Needs Cleaning': { text: 'text-yellow-700', bg: 'bg-yellow-100', dot: 'bg-yellow-500', pin: 'bg-yellow-500' },
    'Occupied': { text: 'text-red-700', bg: 'bg-red-100', dot: 'bg-red-500', pin: 'bg-red-500' },
};

// --- Helper Functions for Map Content ---

const createPopupContent = (toilet: Toilet, isSaved: boolean): string => {
    const styles = statusStyles[toilet.status];
    const starIcons = [...Array(5)].map((_, i) =>
        `<svg class="h-4 w-4 ${toilet.rating > i ? 'text-yellow-400' : 'text-gray-300'}" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>`
    ).join('');

    return `
      <div class="w-56 font-sans">
        <div class="flex justify-between items-start">
            <h3 class="font-bold text-gray-800 text-md pr-4">${toilet.name}</h3>
            <button id="save-btn-${toilet.id}" class="save-btn p-1 -mr-1 text-gray-400 hover:text-blue-500 focus:outline-none" aria-label="${isSaved ? `Remove ${toilet.name} from favorites` : `Save ${toilet.name} to favorites`}">
                <svg class="w-5 h-5 ${isSaved ? 'text-blue-500' : ''}" fill="${isSaved ? 'currentColor' : 'none'}" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" /></svg>
            </button>
        </div>
        <div class="flex items-center justify-between mt-2">
            <div class="flex items-center">
                ${starIcons}
                <span class="text-xs text-gray-500 ml-1.5">${toilet.rating.toFixed(1)}</span>
            </div>
            <div class="flex items-center gap-1.5 text-xs font-medium px-2 py-0.5 rounded-full ${styles.bg} ${styles.text}">
                <div class="w-1.5 h-1.5 rounded-full ${styles.dot}"></div>
                ${toilet.status}
            </div>
        </div>
        <button id="directions-btn-${toilet.id}" class="directions-btn mt-4 w-full flex items-center justify-center gap-2 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-400">
            <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
            <span class="text-sm font-semibold">Directions</span>
        </button>
      </div>
    `;
};


// --- Main Component ---

interface MapViewProps {
    onNavigateTo: (toilet: Toilet) => void;
    toilets: Toilet[];
    onToggleSave: (id: number) => void;
    savedToiletIds: number[];
}

const MapView: React.FC<MapViewProps> = ({ onNavigateTo, toilets, onToggleSave, savedToiletIds }) => {
    const mapContainerRef = useRef<HTMLDivElement>(null);
    const mapRef = useRef<any>(null);
    const markersLayerRef = useRef<any>(null);
    const userLocationMarkerRef = useRef<any>(null);

    // Initialize map
    useEffect(() => {
        if (mapContainerRef.current && !mapRef.current) {
            const map = L.map(mapContainerRef.current, {
                zoomControl: false,
                attributionControl: false,
            }).setView([12.9716, 77.5946], 11); // Central Bangalore, zoomed out for regional view

            L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager_labels_under/{z}/{x}/{y}{r}.png', {
                attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
            }).addTo(map);

            mapRef.current = map;
            markersLayerRef.current = L.featureGroup().addTo(map);
            
            // Add user location marker
             const userIcon = L.divIcon({
                html: `<div class="w-6 h-6 bg-blue-500 rounded-full border-4 border-white shadow-md animate-pulse"></div>`,
                className: '',
                iconSize: [24, 24],
                iconAnchor: [12, 12],
            });
            userLocationMarkerRef.current = L.marker(map.getCenter(), { icon: userIcon, zIndexOffset: 1000 }).addTo(map);

            map.on('move', () => {
                if(userLocationMarkerRef.current) {
                    userLocationMarkerRef.current.setLatLng(map.getCenter());
                }
            });
        }
        
        return () => {
             if (mapRef.current) {
                mapRef.current.remove();
                mapRef.current = null;
            }
        };
    }, []);

    // Update markers when toilets or saved status change
    useEffect(() => {
        if (!mapRef.current || !markersLayerRef.current) return;
        
        const markersLayer = markersLayerRef.current;
        markersLayer.clearLayers();

        toilets.forEach(toilet => {
            const pinColor = statusStyles[toilet.status].pin;
            const toiletIconSvg = `<svg class="h-4 w-4 text-white" viewBox="0 0 24 24" fill="currentColor"><path d="M20 0H4C2.9 0 2 0.9 2 2V6H22V2C22 0.9 21.1 0 20 0Z" /><path d="M17 8H3V15C3 19.97 7.03 24 12 24C16.97 24 21 19.97 21 15V8H17Z" /></svg>`;
            
            const icon = L.divIcon({
                html: `
                    <div class="relative flex items-center justify-center w-8 h-8">
                        <div class="absolute w-full h-full ${pinColor} rounded-full opacity-30 animate-ping-slow"></div>
                        <div class="w-8 h-8 ${pinColor} rounded-full shadow-lg flex items-center justify-center">
                           ${toiletIconSvg}
                        </div>
                    </div>
                `,
                className: 'bg-transparent border-0',
                iconSize: [32, 32],
                iconAnchor: [16, 16],
            });

            const marker = L.marker([toilet.position.lat, toilet.position.lng], { icon });

            const isSaved = savedToiletIds.includes(toilet.id);
            const popupContent = createPopupContent(toilet, isSaved);

            marker.bindPopup(popupContent, { offset: [0, -10] });
            
            marker.on('popupopen', (e) => {
                const popupElement = e.popup.getElement();
                if (!popupElement) return;

                const directionsBtn = popupElement.querySelector(`#directions-btn-${toilet.id}`);
                directionsBtn?.addEventListener('click', () => onNavigateTo(toilet));

                const saveBtn = popupElement.querySelector(`#save-btn-${toilet.id}`);
                saveBtn?.addEventListener('click', () => onToggleSave(toilet.id));
            });

            markersLayer.addLayer(marker);
        });

    }, [toilets, savedToiletIds, onNavigateTo, onToggleSave]);

    return (
        <div className="relative h-64">
            <div ref={mapContainerRef} className="h-full w-full rounded-2xl z-0" />
            <style>
                {`
                @keyframes ping-slow {
                    75%, 100% {
                      transform: scale(2);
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