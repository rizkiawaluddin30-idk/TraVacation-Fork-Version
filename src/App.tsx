import { HashRouter, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { TravelStoreProvider } from './context/TravelStoreContext';
import { HomePage } from './pages/HomePage';
import { PackageDetailPage } from './pages/PackageDetailPage';
import { CityDetailPage } from './pages/CityDetailPage';
import { TransportDetailPage } from './pages/TransportDetailPage';
import { MapPage } from './pages/MapPage';
import { CalculatorPage } from './pages/CalculatorPage';
import { FaqPage } from './pages/FaqPage';
import { HelpCenterPage } from './pages/HelpCenterPage';
import { LoginPage } from './pages/LoginPage';
import { SignupPage } from './pages/SignupPage';
import { ProfilePage } from './pages/ProfilePage';

export function App() {
  return (
    <AuthProvider>
      <TravelStoreProvider>
        <HashRouter>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/paket/:slug" element={<PackageDetailPage />} />
            <Route path="/kota/:slug" element={<CityDetailPage />} />
            <Route path="/transportasi" element={<TransportDetailPage />} />
            <Route path="/peta" element={<MapPage />} />
            <Route path="/kalkulator" element={<CalculatorPage />} />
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
