import { useState, useCallback } from 'react';
import BottomNav from './components/BottomNav';
import HomeScreen from './pages/HomeScreen';
import CategoryListScreen from './pages/CategoryListScreen';
import DetailScreen from './pages/DetailScreen';
import QuizScreen from './pages/QuizScreen';
import ExploreScreen from './pages/ExploreScreen';
import SavedScreen from './pages/SavedScreen';
import ProfileScreen from './pages/ProfileScreen';

function App() {
  const [screen, setScreen] = useState('home');
  const [screenParams, setScreenParams] = useState({});
  const [activeTab, setActiveTab] = useState('home');
  const [history, setHistory] = useState([]);

  const navigate = useCallback((target, params = {}) => {
    setHistory(prev => [...prev, { screen, params: screenParams }]);
    setScreen(target);
    setScreenParams(params);
    
    // Update active tab for main screens
    if (['home', 'explore', 'saved', 'profile'].includes(target)) {
      setActiveTab(target);
    }
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [screen, screenParams]);

  const goBack = useCallback(() => {
    if (history.length > 0) {
      const prev = history[history.length - 1];
      setHistory(h => h.slice(0, -1));
      setScreen(prev.screen);
      setScreenParams(prev.params);
      if (['home', 'explore', 'saved', 'profile'].includes(prev.screen)) {
        setActiveTab(prev.screen);
      }
    } else {
      setScreen('home');
      setScreenParams({});
      setActiveTab('home');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [history]);

  function handleTabChange(tab) {
    setHistory([]);
    setScreen(tab);
    setScreenParams({});
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Determine if bottom nav should be shown
  const showBottomNav = ['home', 'explore', 'saved', 'profile', 'category'].includes(screen);

  return (
    <div className="w-full max-w-[390px] min-h-screen bg-dark-bg relative">
      {screen === 'home' && (
        <HomeScreen onNavigate={navigate} />
      )}
      {screen === 'category' && (
        <CategoryListScreen 
          category={screenParams.category} 
          onNavigate={navigate} 
          onBack={goBack}
        />
      )}
      {screen === 'detail' && (
        <DetailScreen 
          restaurantId={screenParams.id} 
          onBack={goBack}
        />
      )}
      {screen === 'quiz' && (
        <QuizScreen onBack={goBack} />
      )}
      {screen === 'explore' && (
        <ExploreScreen onNavigate={navigate} />
      )}
      {screen === 'saved' && (
        <SavedScreen onNavigate={(tab) => handleTabChange(tab)} />
      )}
      {screen === 'profile' && (
        <ProfileScreen />
      )}

      {showBottomNav && (
        <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
      )}
    </div>
  );
}

export default App;
