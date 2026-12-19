const Hero = () => {
  const scrollToCalculator = () => {
    const calculatorSection = document.getElementById('calculator');
    if (calculatorSection) {
      calculatorSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative bg-[#0a1e3f] text-white py-16 md:py-24 px-4 overflow-hidden">
      
      {/* ФОТО НА ЗАДНЕМ ПЛАНЕ ВО ВЕСЬ РАЗМЕР (без пустых полос сверху и снизу) */}
      <div className="hidden md:block absolute inset-y-0 right-0 w-[65%] h-full z-0">
        <img
          src="/service-hero.png"
          alt="Обслуживание газгольдера"
          // h-full w-full + object-cover заполняет весь блок целиком
          // object-[70%_35%] держит в кадре мастера, дом и люк газгольдера
          className="w-full h-full object-cover object-[70%_35%] contrast-[1.05] saturate-[1.05]"
        />
        
        {/* Плавный переход слева под текстом, справа фото остаётся чистым */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to right, #0a1e3f 0%, rgba(10, 30, 63, 0.95) 25%, rgba(10, 30, 63, 0.55) 45%, rgba(10, 30, 63, 0.1) 65%, transparent 85%)'
          }}
        ></div>
        
        {/* Легкое затемнение у нижней границы для плавного перехода к следующему блоку */}
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0a1e3f]/60 to-transparent"></div>
      </div>

      {/* ОСНОВНОЙ КОНТЕНТ */}
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="max-w-xl">
          <span className="inline-block bg-[#0ea5e9] text-white px-3 py-1 text-sm font-bold uppercase tracking-wider mb-6">
            Сервисный центр
          </span>
          
          <h1 className="text-4xl md:text-6xl font-black uppercase leading-[1.1] mb-6">
            Обслуживание <br/>
            <span className="text-[#0ea5e9]">газгольдера</span> под <br/>
            ключ
          </h1>
          
          <p className="text-lg md:text-xl text-gray-200 mb-8 font-medium">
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
            <button
              onClick={scrollToCalculator}
              className="w-full sm:w-auto bg-[#0ea5e9] text-white px-8 py-4 font-black uppercase tracking-wider text-base hover:bg-white hover:text-[#0a1e3f] transition-colors"
            >
              Рассчитать стоимость
            </button>
          </div>

          {/* МОБИЛЬНАЯ ВЕРСИЯ ФОТО */}
          <div className="md:hidden mt-10 relative w-full rounded-lg overflow-hidden border-2 border-[#0ea5e9]/30 shadow-xl">
            <img
              src="/service-hero.jpg"
              alt="Обслуживание газгольдера"
              className="w-full h-56 object-cover object-[70%_35%] contrast-[1.05]"
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;