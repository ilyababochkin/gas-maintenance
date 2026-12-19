import { useState } from 'react';
import { FaTools, FaChevronDown } from 'react-icons/fa';

const Works = () => {
  const [openId, setOpenId] = useState(null);

  const toggleWork = (id) => {
    setOpenId(openId === id ? null : id);
  };

  const works = [
    { 
      id: 1, 
      cover: '/works/work-1.jpeg',
      title: 'Плановое ТО и опрессовка', 
      desc: 'г. Видное. Проверка герметичности системы, опрессовка и приборная проверка на загазованность.',
      extraPhotos: [
        '/works/work-1-1.jpeg',
        '/works/work-1-2.jpeg',
        '/works/work-1-3.jpeg',
      ]
    },
    { 
      id: 2, 
      cover: '/works/work-2.jpeg',
      title: 'Замена редуктора и шлангов', 
      desc: 'Новая Рига, 45 км от МКАД. Заменили изношенные узлы, проверили настройки давления.',
      extraPhotos: [
        '/works/work-2-1.jpeg',
        '/works/work-2-2.jpeg',
      ]
    },
    { 
      id: 3, 
      cover: '/works/work-3.webp',
      title: 'Ремонт испарителя СУГ', 
      desc: 'Дмитровское шоссе. Восстановили работу испарительной установки для стабильной подачи газа.',
      extraPhotos: [
        '/works/work-3-1.webp',
        '/works/work-3-2.webp',
        '/works/work-3-3.jpeg',
      ]
    },
    { 
      id: 4, 
      cover: '/works/work-4.jpeg',
      title: 'Сервисное обслуживание котельного оборудования', 
      desc: 'Диагностика котла, очистка горелки и теплообменника, проверка автоматики безопасности.',
      extraPhotos: [
        '/works/work-4-1.jpeg',
        '/works/work-4-2.jpeg',
      ]
    },
  ];

  return (
    <section id="works" className="py-16 md:py-24 px-4 bg-white text-[#0a1e3f]">
      <div className="max-w-6xl mx-auto">
        
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-black uppercase leading-tight mb-4">
            Наши <span className="text-[#0ea5e9]">работы</span>
          </h2>
          <p className="text-base md:text-lg font-medium text-[#0a1e3f]/70">
            Нажмите на фотографию, чтобы открыть ещё фото с объекта
          </p>
        </div>

        {/* Каждый элемент сетки выровнен по верху (self-start) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {works.map((work) => {
            const isOpen = openId === work.id;

            return (
              <div key={work.id} className="self-start">
                <div 
                  className={`bg-white border-2 transition-colors duration-300 overflow-hidden ${
                    isOpen 
                      ? 'border-[#0ea5e9] shadow-[6px_6px_0_0_#0ea5e9]' 
                      : 'border-[#0a1e3f]/10 hover:border-[#0a1e3f]/40 hover:shadow-lg'
                  }`}
                >
                  {/* ОСНОВНОЕ ФОТО */}
                  <div 
                    onClick={() => toggleWork(work.id)}
                    className="relative h-60 w-full overflow-hidden bg-[#cbd5e1] cursor-pointer group"
                  >
                    <img
                      src={work.cover}
                      alt={work.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'flex';
                      }}
                    />
                    <div className="hidden absolute inset-0 flex-col items-center justify-center text-[#0a1e3f]/50 bg-[#e0f2fe] p-4 text-center">
                      <FaTools size={32} className="mb-2 text-[#0ea5e9]" />
                      <span className="text-xs font-bold uppercase">Добавьте фото в public/works/</span>
                    </div>

                    <div className={`absolute bottom-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                      isOpen 
                        ? 'bg-[#0ea5e9] text-white rotate-180' 
                        : 'bg-white/90 text-[#0a1e3f] group-hover:bg-[#0ea5e9] group-hover:text-white'
                    }`}>
                      <FaChevronDown size={14} />
                    </div>
                  </div>

                  {/* ЗАГОЛОВОК */}
                  <div 
                    onClick={() => toggleWork(work.id)}
                    className="px-4 py-3 cursor-pointer bg-[#f8fafc] hover:bg-[#e0f2fe]/60 transition-colors flex items-center min-h-[68px]"
                  >
                    <span className="font-black text-sm uppercase leading-snug">
                      {work.title}
                    </span>
                  </div>

                  {/* РАСКРЫВАЮЩИЙСЯ БЛОК */}
                  <div 
                    className={`transition-all duration-500 ease-in-out overflow-hidden ${
                      isOpen ? 'max-h-[800px] opacity-100' : 'max-h-0 opacity-0'
                    }`}
                  >
                    <div className="p-3 bg-[#f8fafc] border-t border-[#0ea5e9]/20 space-y-2">
                      <p className="text-xs text-[#0a1e3f]/70 font-medium leading-relaxed mb-3">
                        {work.desc}
                      </p>

                      {work.extraPhotos.map((photo, idx) => (
                        <div 
                          key={idx} 
                          className="w-full h-36 bg-[#cbd5e1] overflow-hidden border border-[#0a1e3f]/10"
                        >
                          <img
                            src={photo}
                            alt={`${work.title} — фото ${idx + 1}`}
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                            onError={(e) => {
                              e.target.style.display = 'none';
                              e.target.nextSibling.style.display = 'flex';
                            }}
                          />
                          <div className="hidden w-full h-full flex-col items-center justify-center text-[#0a1e3f]/50 bg-[#e0f2fe] text-center p-2">
                            <span className="text-[11px] font-bold uppercase">
                              Фото {idx + 1} ({photo.split('/').pop()})
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Works;