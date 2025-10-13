import React, { useState, useEffect } from 'react';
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

const mockToilets: Toilet[] = [
    { id: 1, name: 'Starbucks', rating: 4.5, status: 'Available', position: { top: '25%', left: '25%' }, address: '123 Coffee Ave', distance: '0.2 mi' },
    { id: 2, name: 'Shell Gas Station', rating: 3, status: 'Occupied', position: { top: '33%', left: '75%' }, address: '456 Fuel Rd', distance: '0.5 mi' },
    { id: 3, name: 'City Park', rating: 5, status: 'Needs Cleaning', position: { top: '75%', left: '33%' }, address: '789 Park Blvd', distance: '0.8 mi' },
    { id: 4, name: 'Public Library', rating: 4, status: 'Available', position: { top: '66%', left: '75%' }, address: '222 Book St', distance: '1.5 mi' },
    { id: 5, name: 'McDonald\'s', rating: 2.5, status: 'Occupied', position: { top: '50%', left: '50%' }, address: '101 Burger Ln', distance: '1.2 mi' },
    { id: 6, name: 'Whole Foods', rating: 4, status: 'Available', position: { top: '85%', left: '60%' }, address: '333 Organic Way', distance: '1.8 mi' },
];

const App: React.FC = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState('');
  const [userPhone, setUserPhone] = useState('');
  const [currentView, setCurrentView] = useState('Home');
  const [navigationTarget, setNavigationTarget] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 7000); // Duration of the splash screen video
    return () => clearTimeout(timer);
  }, []);

  const handleLogin = (name: string, phone: string) => {
    setUserName(name);
    setUserPhone(phone);
    setIsLoggedIn(true);
  };
  
  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserName('');
    setUserPhone('');
    setCurrentView('Home');
    setNavigationTarget(null);
  };

  const handleNavigateTo = (destination: string) => {
    setNavigationTarget(destination);
  };

  const cancelNavigation = () => {
    setNavigationTarget(null);
  };

  const filteredToilets = mockToilets.filter(toilet => 
    toilet.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    toilet.address.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderCurrentView = () => {
    switch (currentView) {
      case 'Home':
        return (
          <>
            <SearchBar value={searchQuery} onChange={setSearchQuery} />
            <MapView onNavigateTo={handleNavigateTo} toilets={filteredToilets} />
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
                />;
      case 'Alerts':
        return <AlertsView />;
      case 'Coupons':
        return <CouponsView />;
      case 'Profile':
        return <ProfileView userName={userName} userPhone={userPhone} onLogout={handleLogout} onNavigate={setCurrentView} />;
      case 'Report Issue':
        return <ReportIssueView onSubmitted={() => setCurrentView('Home')} />;
      case 'Edit Profile':
        return <EditProfileView userName={userName} userPhone={userPhone} onBack={() => setCurrentView('Profile')} />;
      case 'Payment Methods':
        return <PaymentMethodsView onBack={() => setCurrentView('Profile')} />;
      case 'Help & Support':
        return <HelpAndSupportView onBack={() => setCurrentView('Profile')} />;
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
          <LoginView onLogin={handleLogin} />
        )}
        {isLoggedIn && navigationTarget && (
          <DirectionsView destination={navigationTarget} onCancel={cancelNavigation} />
        )}
      </div>
    </div>
  );
};

export default App;