import { useState } from 'react';
import HomeScreen from './screens/HomeScreen';
import RouteScreen from './screens/RouteScreen';
import NavigationScreen from './screens/NavigationScreen';
import PanicScreen from './screens/PanicScreen';
import ParkingScreen from './screens/ParkingScreen';
import BottomNav from './components/BottomNav';
import MapWrapper from './components/MapWrapper';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('home');
  const [destination, setDestination] = useState('');
  const [calmMode, setCalmMode] = useState(true);
  const [parkingNeeded, setParkingNeeded] = useState(true);

  // App context passed to screens
  const context = {
    currentScreen, setCurrentScreen,
    destination, setDestination,
    calmMode, setCalmMode,
    parkingNeeded, setParkingNeeded
  };

  const renderScreen = () => {
    switch(currentScreen) {
      case 'home': return <HomeScreen {...context} />;
      case 'route': return <RouteScreen {...context} />;
      case 'navigation': return <NavigationScreen {...context} />;
      case 'panic': return <PanicScreen {...context} />;
      case 'parking': return <ParkingScreen {...context} />;
      default: return <HomeScreen {...context} />;
    }
  };

  return (
    <MapWrapper>
      <div className="app-container">
        <div className="screen-content" style={{ flex: 1, overflowY: 'auto', paddingBottom: '80px' }}>
          {renderScreen()}
        </div>
        
        {/* Hide bottom nav on navigation screen for minimalism */}
        {currentScreen !== 'navigation' && <BottomNav currentScreen={currentScreen} setCurrentScreen={setCurrentScreen} />}
      </div>
    </MapWrapper>
  );
}

