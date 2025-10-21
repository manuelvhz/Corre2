
import React from 'react';
import SectionWrapper from '../SectionWrapper';

interface ConclusionSectionProps {
  onBackToTopClick: () => void;
}

const ConclusionSection: React.FC<ConclusionSectionProps> = ({ onBackToTopClick }) => {
    return (
        <SectionWrapper id="conclusion" className="text-center">
            <div className="max-w-4xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">Conclusiones: El Poder de la Conexión</h2>
                <p className="mt-6 text-lg text-gray-300 leading-relaxed">
                    Hemos viajado desde los conceptos básicos de la IA hasta las aplicaciones prácticas del análisis de correlaciones. La habilidad de encontrar relaciones ocultas en los datos no es solo una proeza técnica; es la base de la inteligencia, tanto humana como artificial. Al comprender las correlaciones, desbloqueamos la capacidad de predecir, optimizar y descubrir el conocimiento que se esconde en el caos de la información.
                </p>
                <p className="mt-4 text-xl font-semibold text-indigo-300">
                    El futuro de la IA reside en su capacidad para conectar los puntos que nosotros no podemos ver.
                </p>
                <button
                    onClick={onBackToTopClick}
                    className="mt-10 px-6 py-3 bg-gray-700 text-white font-semibold rounded-full hover:bg-gray-600 transition-colors duration-300">
                    Volver al Inicio ↑
                </button>
            </div>
        </SectionWrapper>
    );
};

export default ConclusionSection;
