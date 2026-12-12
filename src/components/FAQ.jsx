import { useState } from 'react';
import { FaChevronDown } from 'react-icons/fa';

const FAQ = () => {
  // ИЗМЕНЕНИЕ ЗДЕСЬ: ставим null, чтобы все вопросы были закрыты по умолчанию
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqs = [
    {
      question: 'Как долго ожидать приезда специалиста?',
      answer: 'Мы стараемся реагировать максимально быстро и приезжаем в день обращения.',
    },
    {
      question: 'Что делать, если почувствовал запах газа?',
      answer: (
        <>
          Немедленно перекройте вентиль подачи газа на газгольдере и на цокольном вводе. Не используйте открытый огонь и электроприборы. Незамедлительно вызовите нашего специалиста по телефону{' '}
          <a href="tel:+79153830140" className="text-red-600 font-bold hover:underline text-base md:text-lg">
            +7 (915) 383-01-40
          </a>.
        </>
      ),
    },
    {
      question: 'Вы работаете с газгольдерами любых производителей?',
      answer: 'Да, мы обслуживаем сосуды для хранения СУГ (сжиженного углеводородного газа) любых производителей.',
    },
    {
      question: 'Как часто нужно производить ТО газгольдера?',
      answer: 'Как и любой сосуд, работающий под давлением, газгольдер требует планового ТО минимум 1 раз в год. Рекомендуется проводить проверку перед заправкой и до начала отопительного сезона.',
    },
    {
      question: 'Что входит в сервисный выезд?',
      answer: 'В стандартный выезд входит: проверка системы на наличие утечек газа, опрессовка системы газоснабжения и приборная проверка на загазованность.',
    },
    {
      question: 'В соответствии с какими нормативными документами выполняется работа?',
      answer: 'Наши специалисты выполняют работы в строгом соответствии с основными требованиями СП 62.13330 «Газораспределительные системы».',
    },
    {
      question: 'Ваши специалисты имеют разрешения на работы?',
      answer: 'Да, все наши сотрудники прошли профильное обучение и имеют все необходимые допуски на работы по обслуживанию сосудов, работающих под давлением.',
    },
  ];

  return (
    <section className="py-16 md:py-24 px-4 bg-white text-[#0a1e3f]">
      <div className="max-w-4xl mx-auto">
        
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-black uppercase leading-tight mb-4">
            Часто задаваемые <span className="text-[#0ea5e9]">вопросы</span>
          </h2>
          <p className="text-base md:text-lg font-medium text-[#0a1e3f]/70">
            Ответы на популярные вопросы о нашей работе и обслуживании газгольдеров.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className={`border-2 transition-colors duration-300 ${
                openIndex === index ? 'border-[#0ea5e9] bg-[#e0f2fe]/30' : 'border-[#0a1e3f]/10 bg-white hover:border-[#0a1e3f]/30'
              }`}
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex justify-between items-center p-5 md:p-6 text-left focus:outline-none"
              >
                <span className="font-black text-base md:text-lg pr-4">{faq.question}</span>
                <FaChevronDown 
                  className={`flex-shrink-0 text-[#0ea5e9] transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`} 
                />
              </button>
              
              <div 
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="p-5 md:p-6 pt-0 text-sm md:text-base font-medium leading-relaxed text-[#0a1e3f]/80">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default FAQ;