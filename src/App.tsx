import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { useEffect, Suspense, lazy } from 'react';
import { TopNav } from './components/TopNav';
import { Footer } from './components/Footer';
import { PageLoader } from './components/LoadingSpinner';
import { useStore } from './store/useStore';
import './i18n/config';

// Lazy load pages for better performance
const Home = lazy(() => import('./pages/Home').then(module => ({ default: module.Home })));
const Players = lazy(() => import('./pages/Players').then(module => ({ default: module.Players })));
const Teams = lazy(() => import('./pages/Teams').then(module => ({ default: module.Teams })));
const PlayerProfile = lazy(() => import('./pages/PlayerProfile').then(module => ({ default: module.PlayerProfile })));
const TeamProfile = lazy(() => import('./pages/TeamProfile').then(module => ({ default: module.TeamProfile })));
const ComparePlayers = lazy(() => import('./pages/ComparePlayers').then(module => ({ default: module.ComparePlayers })));
const CompareTeams = lazy(() => import('./pages/CompareTeams').then(module => ({ default: module.CompareTeams })));
const PlotTeams = lazy(() => import('./pages/PlotTeams').then(module => ({ default: module.PlotTeams })));
const Guide = lazy(() => import('./pages/Guide').then(module => ({ default: module.Guide })));
const NotFound = lazy(() => import('./pages/NotFound').then(module => ({ default: module.NotFound })));

function App() {
  const theme = useStore((state) => state.theme);

  useEffect(() => {
    // Apply theme
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }

    // Remove loading screen if it still exists
    const loadingScreen = document.getElementById('loading-screen');
    if (loadingScreen) {
      setTimeout(() => {
        loadingScreen.style.opacity = '0';
        setTimeout(() => loadingScreen.remove(), 300);
      }, 100);
    }
  }, [theme]);

  return (
    <HelmetProvider>
      <Router>
        <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-primary-50/30 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 flex flex-col">
          <TopNav />
          <main className="flex-1">
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/players" element={<Players />} />
                <Route path="/players/:slug" element={<PlayerProfile />} />
                <Route path="/teams" element={<Teams />} />
                <Route path="/teams/:slug" element={<TeamProfile />} />
                <Route path="/compare/players" element={<ComparePlayers />} />
                <Route path="/compare/teams" element={<CompareTeams />} />
                <Route path="/plots/teams" element={<PlotTeams />} />
                <Route path="/guide" element={<Guide />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
        </div>
      </Router>
    </HelmetProvider>
  );
}

export default App;
