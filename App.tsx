
import React, { useState, useEffect, useRef } from 'react';
import Header from './components/Header';
import IntroductionSection from './components/sections/IntroductionSection';
import CorrelationConceptSection from './components/sections/CorrelationConceptSection';
import MethodsSection from './components/sections/MethodsSection';
import InteractiveVizSection from './components/sections/InteractiveVizSection';
import ApplicationsSection from './components/sections/ApplicationsSection';
import BenefitsLimitationsSection from './components/sections/BenefitsLimitationsSection';
import GlossarySection from './components/sections/GlossarySection';
import ConclusionSection from './components/sections/ConclusionSection';

interface NavbarProps {
  sectionRefs: { [key: string]: React.RefObject<HTMLDivElement> };
  onNavigate: (ref: React.RefObject<HTMLDivElement>) => void;
}

const navItems = [
  { id: 'introduccion', title: 'Introducción' },
  { id: 'concepto', title: 'Concepto' },
  { id: 'metodos', title: 'Métodos' },
  { id: 'visualizaciones', title: 'Visualización' },
  { id: 'aplicaciones', title: 'Aplicaciones' },
  { id: 'beneficios', title: 'Beneficios' },
  { id: 'glosario', title: 'Glosario' },
];

const Navbar: React.FC<NavbarProps> = ({ sectionRefs, onNavigate }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > window.innerHeight - 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-50% 0px -50% 0px',
      threshold: 0,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, observerOptions);

    Object.values(sectionRefs).forEach(ref => {
      if (ref.current) observer.observe(ref.current);
    });

    return () => {
      Object.values(sectionRefs).forEach(ref => {
        if (ref.current) observer.unobserve(ref.current);
      });
    };
  }, [sectionRefs]);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 bg-gray-900/80 backdrop-blur-md shadow-lg transition-transform duration-300 ease-in-out ${isVisible ? 'translate-y-0' : '-translate-y-full'}`}>
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-center h-16">
          <ul className="flex flex-wrap justify-center gap-x-2 md:gap-x-4">
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => onNavigate(sectionRefs[item.id])}
                  className={`px-3 py-2 text-xs md:text-sm font-medium rounded-md transition-colors duration-200 ${
                    activeSection === item.id
                      ? 'text-white bg-indigo-500'
                      : 'text-gray-300 hover:text-white hover:bg-gray-700'
                  }`}
                >
                  {item.title}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
};


const App: React.FC = () => {
  const sections = {
    introduccion: useRef<HTMLDivElement>(null),
    concepto: useRef<HTMLDivElement>(null),
    metodos: useRef<HTMLDivElement>(null),
    visualizaciones: useRef<HTMLDivElement>(null),
    aplicaciones: useRef<HTMLDivElement>(null),
    beneficios: useRef<HTMLDivElement>(null),
    glosario: useRef<HTMLDivElement>(null),
    conclusion: useRef<HTMLDivElement>(null),
  };

  const scrollToSection = (sectionRef: React.RefObject<HTMLDivElement>) => {
    sectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-gray-900 min-h-screen">
      <Navbar sectionRefs={sections} onNavigate={scrollToSection} />
      <Header onExploreClick={() => scrollToSection(sections.introduccion)} />
      <main className="container mx-auto px-6 py-12 md:px-12">
        <div id="introduccion" ref={sections.introduccion}><IntroductionSection /></div>
        <div id="concepto" ref={sections.concepto}><CorrelationConceptSection /></div>
        <div id="metodos" ref={sections.metodos}><MethodsSection /></div>
        <div id="visualizaciones" ref={sections.visualizaciones}><InteractiveVizSection /></div>
        <div id="aplicaciones" ref={sections.aplicaciones}><ApplicationsSection /></div>
        <div id="beneficios" ref={sections.beneficios}><BenefitsLimitationsSection /></div>
        <div id="glosario" ref={sections.glosario}><GlossarySection /></div>
        <div id="conclusion" ref={sections.conclusion}><ConclusionSection onBackToTopClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} /></div>
      </main>
    </div>
  );
};

export default App;
