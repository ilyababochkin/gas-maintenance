import Hero from '../components/Hero';
import Services from '../components/Services';
import Calculator from '../components/Calculator'; // Если у вас есть калькулятор в этом проекте
import FAQ from '../components/FAQ';

const HomePage = () => {
  return (
    <>
      <Hero />
      <Services />
      <Calculator /> 
      <FAQ />
    </>
  );
};

export default HomePage;