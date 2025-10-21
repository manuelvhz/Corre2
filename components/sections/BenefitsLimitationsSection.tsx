
import React from 'react';
import SectionWrapper from '../SectionWrapper';
import SectionHeader from '../SectionHeader';
import { FaCheckCircle, FaExclamationTriangle } from 'react-icons/fa';

const BenefitsLimitationsSection: React.FC = () => {
    return (
        <SectionWrapper id="beneficios">
            <SectionHeader 
                title="6. Beneficios y Limitaciones"
                subtitle="Una mirada equilibrada a lo que el análisis de correlaciones puede y no puede hacer."
            />
            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                <div className="bg-green-500/10 p-6 rounded-lg border-l-4 border-green-400">
                    <h3 className="text-2xl font-bold text-green-300 flex items-center mb-4">
                        <FaCheckCircle className="mr-3" />
                        Beneficios
                    </h3>
                    <ul className="space-y-3 text-gray-300 list-disc list-inside">
                        <li><strong>Descubrimiento de Insights:</strong> Revela patrones y relaciones que no son obvios a simple vista.</li>
                        <li><strong>Base para Predicciones:</strong> Las correlaciones fuertes pueden ser la base para modelos predictivos.</li>
                        <li><strong>Simplificación de Datos:</strong> Ayuda a entender sistemas complejos y a reducir el número de variables a considerar.</li>
                        <li><strong>Automatización:</strong> Permite analizar enormes cantidades de datos de forma automática y eficiente.</li>
                    </ul>
                </div>
                <div className="bg-red-500/10 p-6 rounded-lg border-l-4 border-red-400">
                    <h3 className="text-2xl font-bold text-red-300 flex items-center mb-4">
                        <FaExclamationTriangle className="mr-3" />
                        Limitaciones
                    </h3>
                    <ul className="space-y-3 text-gray-300 list-disc list-inside">
                        <li><strong>No implica Causalidad:</strong> El error más común es asumir que una correlación significa que una variable causa la otra.</li>
                        <li><strong>Solo Relaciones Lineales:</strong> La correlación de Pearson (la más común) no captura relaciones no lineales complejas.</li>
                        <li><strong>Sensibilidad a Outliers:</strong> Valores atípicos pueden distorsionar fuertemente los resultados de la correlación.</li>
                        <li><strong>Requiere Interpretación:</strong> Los resultados necesitan un experto que los interprete en su contexto para ser útiles.</li>
                    </ul>
                </div>
            </div>
        </SectionWrapper>
    );
};

export default BenefitsLimitationsSection;
