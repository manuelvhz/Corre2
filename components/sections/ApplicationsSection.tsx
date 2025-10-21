
import React from 'react';
import SectionWrapper from '../SectionWrapper';
import SectionHeader from '../SectionHeader';
import { FaHeartbeat, FaShoppingCart, FaShieldAlt } from 'react-icons/fa';

const ApplicationCard: React.FC<{ icon: React.ReactNode; title: string; children: React.ReactNode }> = ({ icon, title, children }) => (
    <div className="text-center p-6">
        <div className="flex items-center justify-center w-20 h-20 mx-auto mb-6 bg-gray-800 rounded-full text-indigo-400 text-4xl">
            {icon}
        </div>
        <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
        <p className="text-gray-400">{children}</p>
    </div>
);


const ApplicationsSection: React.FC = () => {
    return (
        <SectionWrapper id="aplicaciones">
            <SectionHeader 
                title="5. Aplicaciones Prácticas"
                subtitle="El análisis de correlaciones es fundamental en innumerables industrias y campos de estudio."
            />
            <div className="grid md:grid-cols-3 gap-8">
                <ApplicationCard icon={<FaHeartbeat />} title="Predicción de Enfermedades">
                    Identificar correlaciones entre hábitos de vida (dieta, ejercicio) y marcadores genéticos con la probabilidad de desarrollar ciertas enfermedades.
                </ApplicationCard>
                <ApplicationCard icon={<FaShoppingCart />} title="Análisis de Mercado">
                    Descubrir qué productos se compran juntos con frecuencia (correlación) para optimizar la disposición en tiendas o crear ofertas ("Si te gustó A, te gustará B").
                </ApplicationCard>
                <ApplicationCard icon={<FaShieldAlt />} title="Detección de Fraudes">
                    Encontrar patrones de transacciones inusuales que se correlacionan con actividades fraudulentas, permitiendo bloquearlas en tiempo real.
                </ApplicationCard>
            </div>
        </SectionWrapper>
    );
};

export default ApplicationsSection;
