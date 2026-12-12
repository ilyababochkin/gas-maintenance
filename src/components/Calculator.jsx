import { useState, useEffect } from 'react';
import { FaCheck } from 'react-icons/fa';
import emailjs from '@emailjs/browser';

const Calculator = () => {
  const [serviceType, setServiceType] = useState('Плановое ТО');
  const [distance, setDistance] = useState(10); 
  const [volume, setVolume] = useState(1500); 
  const [price, setPrice] = useState(0);
  
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('+7 (');
  const [isAgreed, setIsAgreed] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const serviceOptions = [
    'Плановое ТО',
    'Аварийный выезд',
    'Сервисное обслуживание котельного оборудования',
    'Заправка газгольдера СУГ'
  ];

  // --- ОБНОВЛЕННАЯ ЛОГИКА РАСЧЕТА ЦЕН ---
  useEffect(() => {
    let total = 0;

    // 1. ЛОГИКА ТРАНСПОРТНЫХ РАСХОДОВ (для всех услуг, КРОМЕ заправки)
    let transportCost = 0;
    if (distance <= 50) {
      transportCost = 18000; // до А-107
    } else if (distance <= 100) {
      transportCost = 21000; // от А-107 до А-108
    } else {
      // Свыше 100 км
      const extraKm = distance - 100;
      if (serviceType === 'Аварийный выезд') {
        transportCost = 21000 + extraKm * 200;
      } else {
        transportCost = 21000 + extraKm * 150;
      }
    }

    // 2. РАСЧЕТ СТОИМОСТИ УСЛУГ
    if (serviceType === 'Заправка газгольдера СУГ') {
      // Для заправки своя логика (без прибавления transportCost)
      let pricePerLiter = 42; // До 60 км
      if (distance > 250) pricePerLiter = 47;
      else if (distance > 200) pricePerLiter = 46;
      else if (distance > 150) pricePerLiter = 46;
      else if (distance > 100) pricePerLiter = 44;
      else if (distance > 60) pricePerLiter = 43;
      
      total = volume * pricePerLiter;

    } else if (serviceType === 'Аварийный выезд') {
      let emergencyPrice = 22500; // 1500 - 6600
      if (volume >= 11000) emergencyPrice = 25500;
      else if (volume >= 7600) emergencyPrice = 24500;
      
      total = emergencyPrice + transportCost;

    } else if (serviceType === 'Плановое ТО') {
      let plannedPrice = 15500; // 1500 - 6600
      if (volume >= 11000) plannedPrice = 18500;
      else if (volume >= 7600) plannedPrice = 17500;

      total = plannedPrice + transportCost;

    } else {
      // Сервисное обслуживание котельного оборудования
      const basePrice = 5000;
      total = basePrice + transportCost;
    }

    setPrice(total);
  }, [volume, serviceType, distance]);
  // --------------------------------------------------------

  const handlePhoneChange = (e) => {
    let input = e.target.value.replace(/\D/g, '');
    if (input.startsWith('7')) input = input.substring(1);
    let formatted = '+7 (';
    if (input.length > 0) formatted += input.substring(0, 3);
    if (input.length >= 4) formatted += ') ' + input.substring(3, 6);
    if (input.length >= 7) formatted += '-' + input.substring(6, 8);
    if (input.length >= 9) formatted += '-' + input.substring(8, 10);
    setPhone(formatted);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || phone.length < 18 || !isAgreed || isSending) return;

    setIsSending(true);
    setErrorMsg('');

    const templateParams = {
      name, 
      phone,
      service: serviceType,
      volume: `${volume} л`,
      distance: `${distance} км от МКАД`,
      price: `Примерно ${price.toLocaleString('ru-RU')} ₽`,
      form_name: 'Калькулятор на сайте обслуживания',
      page_url: window.location.href,
    };

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID, 
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID, 
        templateParams, 
        { publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY }
      );
      setIsSuccess(true);
    } catch (error) { 
      console.error(error); 
      setErrorMsg('Ошибка отправки. Попробуйте еще раз.'); 
    } finally { 
      setIsSending(false); 
    }
  };

  return (
    <section id="calculator" className="bg-[#e0f2fe] py-16 md:py-20 px-4">
      <div className="max-w-3xl mx-auto bg-white text-[#0a1e3f] p-6 md:p-10 shadow-[8px_8px_0_0_#0a1e3f] md:shadow-[12px_12px_0_0_#0a1e3f] border-2 border-[#0a1e3f]">
        
        <h2 className="text-3xl md:text-4xl font-black mb-8 uppercase text-center leading-tight">
          Рассчитайте <span className="text-[#0ea5e9]">стоимость</span>
        </h2>

        {isSuccess ? (
          <div className="text-center py-10">
            <div className="text-5xl text-[#0ea5e9] mb-4">✓</div>
            <h3 className="text-2xl font-black mb-2">Заявка отправлена!</h3>
            <p className="text-gray-600">Мы свяжемся с вами для уточнения деталей.</p>
            <button onClick={() => window.location.reload()} className="mt-6 bg-[#0a1e3f] text-white px-6 py-2 font-bold hover:bg-[#0ea5e9]">Новый расчет</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-8">
            
            {/* 1. ТИП УСЛУГИ */}
            <div>
              <label className="block font-black mb-2 uppercase text-sm">Тип услуги</label>
              <div className="space-y-3">
                {serviceOptions.map(option => (
                  <label key={option} className="flex items-center gap-3 cursor-pointer group">
                    <input 
                      type="radio" 
                      name="service" 
                      value={option}
                      checked={serviceType === option}
                      onChange={(e) => setServiceType(e.target.value)}
                      className="w-5 h-5 accent-[#0ea5e9]"
                    />
                    <span className={`text-base ${serviceType === option ? 'font-black text-[#0ea5e9]' : 'font-medium'}`}>
                      {option}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* 2. РАССТОЯНИЕ ОТ МКАД */}
            <div className="pt-4 border-t border-gray-200">
              <label className="block font-black mb-2 uppercase text-sm flex justify-between">
                <span>Расстояние от МКАД</span>
                <span className="text-[#0ea5e9] text-lg">{distance} км</span>
              </label>
              <input 
                type="range" 
                min="0" 
                max="300" 
                value={distance} 
                onChange={(e) => setDistance(Number(e.target.value))}
                className="w-full cursor-pointer accent-[#0ea5e9]"
              />
              <div className="flex justify-between text-xs font-bold text-gray-400 mt-1">
                <span>0 км</span>
                <span>300 км</span>
              </div>
              
              {/* Подсказка про транспортные узлы */}
              <p className="text-xs text-[#0a1e3f]/60 mt-2 font-medium">
                * 0-50 км (до А-107) — фиксированный выезд. <br/>
                * 50-100 км (до А-108) — фиксированный выезд. <br/>
                * Свыше 100 км — тарификация за каждый км.
              </p>
            </div>

            {/* 3. ОБЪЕМ ГАЗГОЛЬДЕРА */}
            <div className="pt-4 border-t border-gray-200">
              <label className="block font-black mb-2 uppercase text-sm flex justify-between">
                <span>Объём газгольдера</span>
                <span className="text-[#0ea5e9] text-lg">{volume} л</span>
              </label>
              <input 
                type="range" 
                min="1500" 
                max="12000" 
                step="100" 
                value={volume} 
                onChange={(e) => setVolume(Number(e.target.value))}
                className="w-full cursor-pointer accent-[#0ea5e9]"
              />
              <div className="flex justify-between text-xs font-bold text-gray-400 mt-1">
                <span>1500 л</span>
                <span>12000 л</span>
              </div>
            </div>

            {/* Примерная стоимость */}
            <div className="bg-[#e0f2fe] p-4 border-l-4 border-[#0ea5e9] mt-8">
              <p className="text-sm font-bold uppercase text-gray-600 mb-1">Примерная стоимость:</p>
              <p className="text-3xl md:text-4xl font-black text-[#0a1e3f]">{price.toLocaleString('ru-RU')} ₽</p>
              <p className="text-xs text-gray-500 mt-1">* Точная цена зависит от состояния оборудования</p>
            </div>

            {/* Контакты */}
            <div className="space-y-6 pt-4 border-t border-gray-200">
              <div>
                <label className="block font-black mb-2 uppercase text-sm">Ваше имя</label>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} required className="w-full border-b-2 border-[#0a1e3f]/20 py-2 text-lg font-bold focus:outline-none focus:border-[#0ea5e9] bg-transparent" />
              </div>
              <div>
                <label className="block font-black mb-2 uppercase text-sm">Ваш телефон</label>
                <input type="tel" value={phone} onChange={handlePhoneChange} required className="w-full border-b-2 border-[#0a1e3f]/20 py-2 text-lg font-bold focus:outline-none focus:border-[#0ea5e9] bg-transparent" />
              </div>
              
              <div className="flex items-start gap-3">
                <input type="checkbox" checked={isAgreed} onChange={() => setIsAgreed(!isAgreed)} required className="mt-1 w-5 h-5 accent-[#0ea5e9]" />
                <p className="text-xs text-gray-600 font-medium">Нажимая на кнопку, вы даете согласие на обработку персональных данных</p>
              </div>
            </div>

            {errorMsg && <div className="text-red-500 font-bold text-sm">{errorMsg}</div>}

            <button type="submit" disabled={isSending} className="w-full bg-[#0ea5e9] text-white py-4 font-black uppercase text-lg hover:bg-[#0a1e3f] transition-colors shadow-[4px_4px_0_0_#0a1e3f]">
              {isSending ? 'Отправка...' : 'Отправить заявку'}
            </button>

          </form>
        )}
      </div>
    </section>
  );
};

export default Calculator;