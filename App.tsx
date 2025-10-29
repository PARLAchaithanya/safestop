import React, { useState, useEffect, useRef } from 'react';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import MapView from './components/MapView';
import ActionButtons from './components/ActionButtons';
import BottomNav from './components/BottomNav';
import LoginView from './components/LoginView';
import ListView, { Toilet } from './components/ListView';
import AlertsView from './components/AlertsView';
import ProfileView from './components/ProfileView';
import CouponsView from './components/CouponsView';
import ReportIssueView from './components/ReportIssueView';
import DirectionsView from './components/DirectionsView';
import EditProfileView from './components/EditProfileView';
import PaymentMethodsView from './components/PaymentMethodsView';
import HelpAndSupportView from './components/HelpAndSupportView';
import SplashScreen from './components/SplashScreen';
import FavoritesView from './components/FavoritesView';
import ActivityLogView, { Activity } from './components/ActivityLogView';
import { saveUserData, loadUserData, clearUserData } from './services/userData';

const mockToilets: Toilet[] = [
    // --- Central Bangalore ---
    { id: 6, name: 'Cubbon Park Public Toilet', rating: 3.2, status: 'Available', position: { lat: 12.9757, lng: 77.5929 }, address: 'Near Queen Victoria Statue', distance: '0.5 km' },
    { id: 7, name: 'UB City Mall', rating: 4.8, status: 'Available', position: { lat: 12.9719, lng: 77.5938 }, address: '24, Vittal Mallya Rd', distance: '0.2 km' },
    { id: 17, name: 'Kempegowda Bus Station (Majestic)', rating: 2.8, status: 'Needs Cleaning', position: { lat: 12.9767, lng: 77.5713 }, address: 'Gubbi Thotadappa Road', distance: '2.1 km' },
    { id: 18, name: 'Bangalore City Railway Station', rating: 3.4, status: 'Occupied', position: { lat: 12.9774, lng: 77.5671 }, address: 'Majestic', distance: '2.5 km' },

    // --- South Bangalore ---
    { id: 1, name: 'Forum Mall, Koramangala', rating: 4.5, status: 'Available', position: { lat: 12.9352, lng: 77.6245 }, address: '21, Hosur Rd, Koramangala', distance: '1.2 km' },
    { id: 10, name: 'Jayanagar 4th Block Bus Stand', rating: 3.5, status: 'Available', position: { lat: 12.9234, lng: 77.5826 }, address: '4th Block, Jayanagar', distance: '4.5 km' },
    { id: 11, name: 'Lalbagh Botanical Garden West Gate', rating: 3.7, status: 'Available', position: { lat: 12.9507, lng: 77.5849 }, address: 'West Gate, Lalbagh', distance: '3.8 km' },

    // --- East Bangalore ---
    { id: 4, name: 'Indiranagar Metro Station', rating: 4.0, status: 'Needs Cleaning', position: { lat: 12.9784, lng: 77.6408 }, address: 'CMH Road, Indiranagar', distance: '3.1 km' },
    { id: 5, name: 'Toit Brewpub', rating: 4.6, status: 'Available', position: { lat: 12.9793, lng: 77.6433 }, address: '298, 100 Feet Rd, Indiranagar', distance: '3.5 km' },
    { id: 15, name: 'Phoenix Marketcity', rating: 4.6, status: 'Occupied', position: { lat: 12.996, lng: 77.696 }, address: 'Whitefield Main Rd, Mahadevapura', distance: '12 km' },

    // --- North Bangalore ---
    { id: 12, name: 'Orion Mall', rating: 4.7, status: 'Available', position: { lat: 13.0112, lng: 77.5549 }, address: 'Brigade Gateway, Malleshwaram', distance: '6.2 km' },
    { id: 13, name: 'Kempegowda International Airport', rating: 4.9, status: 'Available', position: { lat: 13.1986, lng: 77.7066 }, address: 'KIAL Rd, Devanahalli', distance: '35 km' },
    { id: 14, name: 'Yeshwantpur Railway Station', rating: 3.6, status: 'Needs Cleaning', position: { lat: 13.0238, lng: 77.5515 }, address: 'Tumkur Road, Yeshwantpur', distance: '7.0 km' },

    // --- Surrounding Villages & Towns ---
    { id: 19, name: 'Devanahalli Fort Public Toilet', rating: 3.5, status: 'Available', position: { lat: 13.235, lng: 77.701 }, address: 'Near Devanahalli Fort Entrance', distance: '38 km' },
    { id: 20, name: 'Hoskote Lake Park Restroom', rating: 3.8, status: 'Available', position: { lat: 13.074, lng: 77.794 }, address: 'MVJ College Road, Hoskote', distance: '25 km' },
    { id: 21, name: 'Anekal Town Bus Stand', rating: 3.1, status: 'Needs Cleaning', position: { lat: 12.709, lng: 77.697 }, address: 'Market Road, Anekal', distance: '40 km' },
    { id: 22, name: 'Nelamangala Toll Plaza Stop', rating: 3.4, status: 'Occupied', position: { lat: 13.097, lng: 77.387 }, address: 'NH48, near Nelamangala Toll', distance: '28 km' },
    { id: 23, name: 'Sarjapur Market Public Convenience', rating: 3.6, status: 'Available', position: { lat: 12.862, lng: 77.788 }, address: 'Attibele-Sarjapur Rd, Sarjapur', distance: '22 km' },
    { id: 24, name: 'Bidadi Industrial Area Canteen', rating: 4.0, status: 'Available', position: { lat: 12.788, lng: 77.384 }, address: 'KIADB, Bidadi', distance: '32 km' },
    { id: 25, name: 'Doddaballapura Bus Terminal', rating: 3.3, status: 'Needs Cleaning', position: { lat: 13.292, lng: 77.539 }, address: 'Main Bus Stand, Doddaballapura', distance: '42 km' }
];

const App: React.FC = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState('');
  const [userPhone, setUserPhone] = useState('');
  const [currentView, setCurrentView] = useState('Home');
  const [navigationTarget, setNavigationTarget] = useState<Toilet | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [savedToiletIds, setSavedToiletIds] = useState<number[]>([]);
  const [activities, setActivities] = useState<Activity[]>([]);

  // FIX: Explicitly initialize useRef with `undefined` to satisfy stricter TypeScript/linter rules that may not allow an empty `useRef()` call.
  const prevViewRef = useRef<string | undefined>(undefined);
  useEffect(() => {
    prevViewRef.current = currentView;
  });
  const prevView = prevViewRef.current;

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 7000); // Duration of the splash screen video
    
    const storedUser = loadUserData();
    if (storedUser) {
        setUserName(storedUser.name);
        setUserPhone(storedUser.phone);
        setIsLoggedIn(true);
    }

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const storedSavedIds = localStorage.getItem('savedToilets');
    if (storedSavedIds) {
        setSavedToiletIds(JSON.parse(storedSavedIds));
    }
    const storedActivities = localStorage.getItem('userActivities');
    if (storedActivities) {
        setActivities(JSON.parse(storedActivities));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('savedToilets', JSON.stringify(savedToiletIds));
  }, [savedToiletIds]);

  useEffect(() => {
    localStorage.setItem('userActivities', JSON.stringify(activities));
  }, [activities]);

  useEffect(() => {
    if (prevView === 'Home' && currentView === 'List View' && searchQuery.trim() !== '') {
        logActivity('Search', { query: searchQuery });
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentView, prevView, searchQuery]);

  const logActivity = (type: string, data: Record<string, any>) => {
    const newActivity: Activity = {
        timestamp: new Date().toISOString(),
        type,
        data
    };
    setActivities(prevActivities => [...prevActivities, newActivity]);
  };

  const clearActivityLog = () => {
    setActivities([]);
    localStorage.removeItem('userActivities');
  };

  const handleLogin = (name: string, phone: string) => {
    setUserName(name);
    setUserPhone(phone);
    setIsLoggedIn(true);
    saveUserData({ name, phone });
  };
  
  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserName('');
    setUserPhone('');
    setCurrentView('Home');
    setNavigationTarget(null);
    clearUserData();
  };

  const handleNavigateTo = (toilet: Toilet) => {
    setNavigationTarget(toilet);
  };

  const cancelNavigation = () => {
    setNavigationTarget(null);
  };

  const handleToggleSave = (toiletId: number) => {
    setSavedToiletIds(prevIds => 
        prevIds.includes(toiletId)
            ? prevIds.filter(id => id !== toiletId)
            : [...prevIds, toiletId]
    );
  };

  const filteredToilets = mockToilets.filter(toilet => 
    toilet.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    toilet.address.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const savedToilets = mockToilets.filter(toilet => savedToiletIds.includes(toilet.id));

  const renderCurrentView = () => {
    switch (currentView) {
      case 'Home':
        return (
          <>
            <SearchBar value={searchQuery} onChange={setSearchQuery} />
            <MapView 
                onNavigateTo={handleNavigateTo} 
                toilets={filteredToilets}
                onToggleSave={handleToggleSave}
                savedToiletIds={savedToiletIds} 
            />
            <ActionButtons onNavigate={setCurrentView} />
            <div className="space-y-3 pt-4 pb-4">
              <div className="h-2.5 bg-gray-100 rounded-full w-3/4 mx-auto"></div>
              <div className="h-2.5 bg-gray-100 rounded-full w-1/2 mx-auto"></div>
            </div>
          </>
        );
      case 'List View':
        return <ListView 
                  onNavigateTo={handleNavigateTo} 
                  toilets={filteredToilets}
                  searchQuery={searchQuery}
                  onSearchChange={setSearchQuery}
                  onToggleSave={handleToggleSave}
                  savedToiletIds={savedToiletIds}
                />;
      case 'Alerts':
        return <AlertsView />;
      case 'Coupons':
        return <CouponsView />;
      case 'Profile':
        return <ProfileView userName={userName} userPhone={userPhone} onLogout={handleLogout} onNavigate={setCurrentView} />;
      case 'My Favorites':
        return <FavoritesView 
                  savedToilets={savedToilets}
                  onNavigateTo={handleNavigateTo}
                  onToggleSave={handleToggleSave}
                  savedToiletIds={savedToiletIds}
                />;
      case 'Feedback':
        return <ReportIssueView onSubmitted={() => setCurrentView('Home')} logActivity={logActivity} toilets={mockToilets} />;
      case 'Edit Profile':
        return <EditProfileView userName={userName} userPhone={userPhone} onBack={() => setCurrentView('Profile')} logActivity={logActivity} />;
      case 'Payment Methods':
        return <PaymentMethodsView onBack={() => setCurrentView('Profile')} />;
      case 'Help & Support':
        return <HelpAndSupportView onBack={() => setCurrentView('Profile')} />;
      case 'Activity Log':
        return <ActivityLogView activities={activities} onClear={clearActivityLog} />;
      default:
        return null; // Or a default view for other tabs like Profile
    }
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-200 font-sans p-4">
      <div className="h-[80vh] max-h-[720px] aspect-[9/16] bg-white rounded-[40px] shadow-2xl overflow-hidden flex flex-col relative">
        {showSplash ? (
          <SplashScreen />
        ) : isLoggedIn ? (
          <>
            <Header onNavigate={setCurrentView} />
            <main className="flex-grow px-6 py-4 space-y-6 overflow-y-auto no-scrollbar">
              {renderCurrentView()}
            </main>
            <BottomNav activeTab={currentView} onTabClick={setCurrentView} />
          </>
        ) : (
          <LoginView onLogin={handleLogin} logActivity={logActivity} />
        )}
        {isLoggedIn && navigationTarget && (
          <DirectionsView destinationToilet={navigationTarget} onCancel={cancelNavigation} />
        )}
      </div>
    </div>
  );
};

export default App;
