import React from 'react';

const Hero = () => {
  const scrollToCalculator = () => {
    const calculatorSection = document.getElementById('calculator');
    if (calculatorSection) {
      calculatorSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative bg-[#0a1e3f] text-white py-16 md:py-24 px-4 overflow-hidden">
      {/* Декоративный диагональный фон справа (как на скриншоте) */}
      <div 
        className="absolute top-0 right-0 w-1/2 h-full bg-[#0f2a56] z-0"
        style={{ clipPath: 'polygon(25% 0, 100% 0, 100% 100%, 0 100%)' }}
      ></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="max-w-2xl">
          <span className="inline-block bg-[#0ea5e9] text-white px-3 py-1 text-sm font-bold uppercase tracking-wider mb-6">
            Сервисный центр
          </span>
          
          <h1 className="text-4xl md:text-6xl font-black uppercase leading-[1.1] mb-6">
            Обслуживание <br/>
            <span className="text-[#0ea5e9]">газгольдера</span> под <br/>
            ключ
          </h1>
          
          <p className="text-lg md:text-xl text-gray-200 mb-8 font-medium max-w-xl">
            Плановое ТО, заправка, ремонт и аварийный выезд. Работаем по Москве и области. Гарантия на все работы — 1 год.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10 text-sm md:text-base font-semibold">
            <div className="flex items-center gap-2">
              <span className="text-[#0ea5e9] font-black">✓</span> Выезд за 24 часа
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#0ea5e9] font-black">✓</span> Официальный договор
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#0ea5e9] font-black">✓</span> Свои специалисты
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[#0ea5e9] font-black">✓</span> Гарантия 12 мес.
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            {/* ОСТАВЛЯЕМ ТОЛЬКО ОДНУ КНОПКУ */}
            <button
              onClick={scrollToCalculator}
              className="w-full sm:w-auto bg-[#0ea5e9] text-white px-8 py-4 font-black uppercase tracking-wider text-base hover:bg-white hover:text-[#0a1e3f] transition-colors"
            >
              Рассчитать стоимость
            </button>
            
            {/* Кнопка "Позвонить" удалена */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;