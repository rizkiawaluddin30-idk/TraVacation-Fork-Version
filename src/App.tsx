import { useEffect } from 'react';
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { TravelStoreProvider } from './context/TravelStoreContext';
import { HomePage } from './pages/HomePage';
import { PackagesPage } from './pages/PackagesPage';
import { PackageDetailPage } from './pages/PackageDetailPage';
import { CityDetailPage } from './pages/CityDetailPage';
import { MapPage } from './pages/MapPage';
import { FaqPage } from './pages/FaqPage';
import { HelpCenterPage } from './pages/HelpCenterPage';
import { LoginPage } from './pages/LoginPage';
import { SignupPage } from './pages/SignupPage';
import { ProfilePage } from './pages/ProfilePage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);
  return null;
}

export function App() {
  return (
    <AuthProvider>
      <TravelStoreProvider>
        <HashRouter>
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/paket" element={<PackagesPage />} />
            <Route path="/paket/:slug" element={<PackageDetailPage />} />
            <Route path="/kota/:slug" element={<CityDetailPage />} />
            <Route path="/peta" element={<MapPage />} />
            <Route path="/faq" element={<FaqPage />} />
            <Route path="/help-center" element={<HelpCenterPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/profil" element={<ProfilePage />} />
          </Routes>
        </HashRouter>
      </TravelStoreProvider>
    </AuthProvider>
  );
}

export default App;
