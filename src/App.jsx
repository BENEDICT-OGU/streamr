import React, { useState } from 'react';
import SplashScreen from './components/SplashScreen';
import StreamrLoading from './components/StreamrLoading';
import MainApp from './MainApp';

function App() {
  const [appState, setAppState] = useState('splash'); // 'splash', 'loading', 'main'

  const handleSplashComplete = () => {
    setAppState('loading');
    
    // After loading screen, show main app
    setTimeout(() => {
      setAppState('main');
    }, 3000); // Loading screen duration
  };

  // Show splash screen first (5 seconds)
  if (appState === 'splash') {
    return <SplashScreen onComplete={handleSplashComplete} />;
  }

  // Then show the main loading screen
  if (appState === 'loading') {
    return <StreamrLoading />;
  }

  // Finally show the main app
  return <MainApp />;
}

export default App;