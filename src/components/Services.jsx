// Добавил FaFire для новой иконки
import { FaWrench, FaTruck, FaSnowflake, FaShieldAlt, FaCog, FaFire } from 'react-icons/fa';

const Services = () => {
  const services = [
    { 
      icon: <FaSnowflake />, 
      title: "Плановое ТО (подготовка к отопительному сезону)", 
      desc: "Проверка герметичности, редукторов, датчиков. Комплексная диагностика системы газоснабжения перед отопительным сезоном." 
    },
    { 
      icon: <FaCog />, 
      title: "Сервисное обслуживание котельного оборудования", 
      desc: "Диагностика котла, очистка горелки и теплообменника, проверка автоматики безопасности, настройка и проверка работы." 
    },
    { 
      icon: <FaShieldAlt />, 
      title: "Аварийный выезд", 
      desc: "Оперативное устранение утечек и неисправностей 24/7." 
    },
    { 
      icon: <FaTruck />, 
      title: "Заправка резервуара газом", 
      desc: "Доставим качественный сжиженный углеводородный газ (СУГ)." 
    },
    { 
      icon: <FaWrench />, 
      title: "Ремонт и замена", 
      desc: "Замена редукторов, шлангов, арматуры. Работаем с любыми брендами." 
    },
    // ИЗМЕНЕННАЯ КАРТОЧКА
    { 
      icon: <FaFire />, 
      title: "Ремонт испарительного оборудования для СУГ", 
      desc: "Применяются для принудительного испарения жидкой фазы сжиженного газа, когда естественного испарения в резервуарах недостаточно." 
    },
  ];

  return (
    <section id="services" className="py-16 md:py-24 px-4 bg-[#e0f2fe]">
      <div className="max-w-6xl mx-auto">
        
        <h2 className="text-3xl md:text-5xl font-black mb-10 text-[#0a1e3f] uppercase text-center leading-tight">
          Каталог оказываемых <span className="text-[#0ea5e9]">услуг</span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <div 
              key={i} 
              className="bg-white p-6 md:p-8 border-b-4 border-[#0ea5e9] shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
            >
              <div className="text-4xl text-[#0ea5e9] mb-6">
                {s.icon}
              </div>
              <h3 className="font-black text-lg md:text-xl mb-3 text-[#0a1e3f] uppercase leading-snug">
                {s.title}
              </h3>
              <p className="text-[#0a1e3f]/70 text-sm md:text-base leading-relaxed flex-grow">
                {s.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Services;