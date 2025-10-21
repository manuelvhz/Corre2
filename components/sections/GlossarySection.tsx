
import React, { useState } from 'react';
import SectionWrapper from '../SectionWrapper';
import SectionHeader from '../SectionHeader';

interface GlossaryItemProps {
    term: string;
    definition: string;
}

const GlossaryItem: React.FC<GlossaryItemProps> = ({ term, definition }) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="border-b border-gray-700">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full text-left p-4 flex justify-between items-center hover:bg-gray-800 transition-colors duration-200"
            >
                <span className="font-semibold text-white">{term}</span>
                <span className={`transform transition-transform duration-300 ${isOpen ? 'rotate-180' : 'rotate-0'}`}>▼</span>
            </button>
            {isOpen && (
                <div className="p-4 bg-gray-900 text-gray-400">
                    {definition}
                </div>
            )}
        </div>
    );
};

const glossaryTerms = [
    { term: "Aprendizaje No Supervisado", definition: "Tipo de machine learning donde el algoritmo aprende de datos no etiquetados, buscando patrones por sí mismo." },
    { term: "Clustering", definition: "Técnica de agrupar un conjunto de objetos de tal manera que los objetos en el mismo grupo (clúster) son más similares entre sí que con los de otros grupos." },
    { term: "Coeficiente de Correlación", definition: "Un valor numérico entre -1 y 1 que mide la fuerza y dirección de la relación lineal entre dos variables." },
    { term: "Dimensionalidad", definition: "Se refiere al número de características o variables en un conjunto de datos." },
    { term: "Heatmap (Mapa de Calor)", definition: "Una representación gráfica de datos donde los valores individuales contenidos en una matriz se representan como colores." },
    { term: "Outlier (Valor Atípico)", definition: "Una observación que se aleja significativamente de otras observaciones en un conjunto de datos." },
    { term: "PCA (Análisis de Componentes Principales)", definition: "Una técnica de reducción de dimensionalidad que transforma un conjunto de variables posiblemente correlacionadas en un conjunto de valores linealmente no correlacionados llamados componentes principales." },
];

const GlossarySection: React.FC = () => {
    return (
        <SectionWrapper id="glosario">
            <SectionHeader 
                title="7. Glosario"
                subtitle="Define los términos clave utilizados en esta guía."
            />
            <div className="max-w-3xl mx-auto">
                <h3 className="text-2xl font-bold text-white mb-4">Glosario Interactivo</h3>
                <div className="rounded-lg overflow-hidden border border-gray-700">
                    {glossaryTerms.map(item => (
                        <GlossaryItem key={item.term} term={item.term} definition={item.definition} />
                    ))}
                </div>
            </div>
        </SectionWrapper>
    );
};

export default GlossarySection;
