import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { SearchModal } from './components/SearchModal';
import { TrailerModal } from './components/TrailerModal';
import { VideoPlayerModal } from './components/VideoPlayerModal';
import { AskQuestionModal } from './components/AskQuestionModal';
import { ToastContainer } from './components/ToastContainer';
import { Home } from './pages/Home';

const Movies = lazy(() => import('./pages/Movies').then((m) => ({ default: m.Movies })));
const Shows = lazy(() => import('./pages/Shows').then((m) => ({ default: m.Shows })));
const Upcoming = lazy(() => import('./pages/Upcoming').then((m) => ({ default: m.Upcoming })));
const Favorites = lazy(() => import('./pages/Favorites').then((m) => ({ default: m.Favorites })));
const Community = lazy(() => import('./pages/Community').then((m) => ({ default: m.Community })));
const Account = lazy(() => import('./pages/Account').then((m) => ({ default: m.Account })));
const Plans = lazy(() => import('./pages/Plans').then((m) => ({ default: m.Plans })));
const TitleDetails = lazy(() =>
  import('./pages/TitleDetails').then((m) => ({ default: m.TitleDetails }))
);

const ScrollToTop: React.FC = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname, hash]);

  return null;
};

const PageLoader: React.FC = () => (
  <div className="min-h-[60vh] flex items-center justify-center bg-[#050505]">
    <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#8500FF]/30 border-t-[#8500FF]" />
  </div>
);

export function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="min-h-screen w-full max-w-full overflow-x-hidden flex flex-col bg-[#050505] text-white">
          <Navbar />
          <div className="flex-1 min-w-0 w-full">
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/movies" element={<Movies />} />
                <Route path="/shows" element={<Shows />} />
                <Route path="/upcoming" element={<Upcoming />} />
                <Route path="/favorites" element={<Favorites />} />
                <Route path="/community" element={<Community />} />
                <Route path="/account" element={<Account />} />
                <Route path="/plans" element={<Plans />} />
                <Route path="/title/:id" element={<TitleDetails />} />
                <Route path="*" element={<Home />} />
              </Routes>
            </Suspense>
          </div>
          <Footer />

          {/* Global Interactive Overlays */}
          <SearchModal />
          <TrailerModal />
          <VideoPlayerModal />
          <AskQuestionModal />
          <ToastContainer />
        </div>
      </BrowserRouter>
    </AppProvider>
  );
}

export default App;
