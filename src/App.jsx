import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import CookieBanner from './components/CookieBanner'; // <-- Импорт баннера
import HomePage from './pages/HomePage';
import PrivacyPage from './pages/PrivacyPage';
import ConsentPage from './pages/ConsentPage';

function App() {
  return (
    <BrowserRouter>
      <div className="font-sans text-[#0a1e3f] flex flex-col min-h-screen bg-white relative">
        <Header />
        
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/privacy" element={<PrivacyPage />} />
            <Route path="/consent" element={<ConsentPage />} />
          </Routes>
        </main>
        
        <Footer />
        
        {/* БАННЕР COOKIES (находится в самом низу, чтобы быть поверх всего) */}
        <CookieBanner />
      </div>
    </BrowserRouter>
  );
}

export default App;