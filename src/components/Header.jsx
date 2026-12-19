import { useState } from 'react';
import { FiPhone, FiMenu, FiX } from 'react-icons/fi';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import logo from '../assets/logo.png';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeMenu = () => setIsMenuOpen(false);
  
  const navigate = useNavigate();
  const location = useLocation();

  const scrollToSection = (e, id) => {
    e.preventDefault();
    closeMenu();

    if (location.pathname === '/') {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate('/#' + id);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white text-[#0a1e3f] border-b-4 border-[#0a1e3f]">
      <div className="flex justify-between items-center px-4 md:px-6 py-3 md:py-4">
        
        <Link to="/" className="flex items-center gap-3" onClick={closeMenu}>
          <img src={logo} alt="Автономные технологии" className="h-10 md:h-12 w-auto object-contain" />
          <span className="font-black text-xs md:text-sm hidden sm:block uppercase tracking-wider text-[#0a1e3f] leading-tight">
            Автономные<br/>Технологии
          </span>
        </Link>

        {/* ДЕСКТОПНОЕ МЕНЮ */}
        <nav className="hidden lg:flex gap-6 xl:gap-8 text-sm font-black uppercase tracking-widest items-center">
          <a 
            href="#services" 
            onClick={(e) => scrollToSection(e, 'services')} 
            className="hover:text-[#0ea5e9] transition text-[#0a1e3f]"
          >
            Услуги
          </a>
          <a 
            href="#calculator" 
            onClick={(e) => scrollToSection(e, 'calculator')} 
            className="hover:text-[#0ea5e9] transition text-[#0a1e3f]"
          >
            Стоимость
          </a>
          <a 
            href="#works" 
            onClick={(e) => scrollToSection(e, 'works')} 
            className="hover:text-[#0ea5e9] transition text-[#0a1e3f]"
          >
            Наши работы
          </a>
          <a 
            href="#faq" 
            onClick={(e) => scrollToSection(e, 'faq')} 
            className="hover:text-[#0ea5e9] transition text-[#0a1e3f]"
          >
            Вопросы
          </a>
        </nav>

        <div className="hidden lg:flex items-center gap-2 font-black text-[#0a1e3f]">
          <FiPhone className="text-[#0ea5e9]" />
          <span>+7 (915) 383-01-40</span>
        </div>

        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="lg:hidden text-[#0a1e3f] p-2"
          aria-label="Меню"
        >
          {isMenuOpen ? <FiX size={28} /> : <FiMenu size={28} />}
        </button>
      </div>

      {/* МОБИЛЬНОЕ МЕНЮ */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 bg-[#0a1e3f] text-white ${
          isMenuOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav className="flex flex-col py-4">
          <a 
            href="#services" 
            onClick={(e) => scrollToSection(e, 'services')} 
            className="px-6 py-4 font-black uppercase tracking-wider hover:bg-[#0ea5e9] transition"
          >
            Услуги
          </a>
          <a 
            href="#calculator" 
            onClick={(e) => scrollToSection(e, 'calculator')} 
            className="px-6 py-4 font-black uppercase tracking-wider hover:bg-[#0ea5e9] transition"
          >
            Стоимость
          </a>
          <a 
            href="#works" 
            onClick={(e) => scrollToSection(e, 'works')} 
            className="px-6 py-4 font-black uppercase tracking-wider hover:bg-[#0ea5e9] transition"
          >
            Наши работы
          </a>
          <a 
            href="#faq" 
            onClick={(e) => scrollToSection(e, 'faq')} 
            className="px-6 py-4 font-black uppercase tracking-wider hover:bg-[#0ea5e9] transition"
          >
            Вопросы
          </a>
          
          <a href="tel:+79153830140" className="px-6 py-4 font-black flex items-center gap-2 border-t border-white/20 mt-2">
            <FiPhone className="text-[#0ea5e9]" />
            <span>+7 (915) 383-01-40</span>
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;