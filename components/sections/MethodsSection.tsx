
import React from 'react';
import SectionWrapper from '../SectionWrapper';
import SectionHeader from '../SectionHeader';
import { FaProjectDiagram, FaObjectGroup, FaChartBar } from 'react-icons/fa';

const MethodCard: React.FC<{ icon: React.ReactNode; title: string; children: React.ReactNode }> = ({ icon, title, children }) => (
    <div className="bg-gray-800/50 p-6 rounded-lg hover:bg-gray-800/80 transition-colors duration-300">
        <div className="flex items-center space-x-4 mb-4">
            <div className="text-3xl text-indigo-400">{icon}</div>
            <h3 className="text-xl font-bold text-white">{title}</h3>
        </div>
        <p className="text-gray-400">{children}</p>
    </div>
);


const MethodsSection: React.FC = () => {
    return (
        <SectionWrapper id="metodos">
            <SectionHeader 
                title="3. Métodos y Técnicas"
                subtitle="Herramientas que usan los algoritmos para desvelar las relaciones en los datos."
            />
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                <MethodCard icon={<FaChartBar />} title="Matriz de Correlación">
                    Es una tabla que muestra los coeficientes de correlación entre muchas variables. Los colores ayudan a identificar rápidamente las relaciones fuertes (positivas o negativas) en un "heatmap".
                </MethodCard>
                <MethodCard icon={<FaProjectDiagram />} title="Reducción de Dimensionalidad (PCA)">
                    Técnicas como el Análisis de Componentes Principales (PCA) simplifican datos complejos al combinar variables correlacionadas. Ayuda a visualizar y analizar datos con muchas características.
                </MethodCard>
                <MethodCard icon={<FaObjectGroup />} title="Agrupamiento (Clustering)">
                    Algoritmos que agrupan puntos de datos basándose en su similitud. Los datos dentro de un mismo grupo están altamente correlacionados entre sí, revelando segmentos naturales en la información.
                </MethodCard>
            </div>
        </SectionWrapper>
    );
};

export default MethodsSection;
