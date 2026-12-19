import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import CookieBanner from './components/CookieBanner';
import HomePage from './pages/HomePage';
import PrivacyPage from './pages/PrivacyPage';
import ConsentPage from './pages/ConsentPage';

const ScrollToHash = () => {
  const { hash, pathname } = useLocation();

  useEffect(() => {
    // Отправляем хит в Яндекс.Метрику при каждом переходе по страницам
    if (typeof window.ym === 'function') {
      window.ym(115182173, 'hit', window.location.href);
    }

    if (hash) {
      const id = hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [hash, pathname]);

  return null;
};

function App() {
  return (
    <BrowserRouter>
      <ScrollToHash />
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
        
        {/* Баннер Cookie */}
        <CookieBanner />
      </div>
    </BrowserRouter>
  );
}

export default App;