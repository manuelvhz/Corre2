
import React, { useState, useMemo } from 'react';
import SectionWrapper from '../SectionWrapper';
import SectionHeader from '../SectionHeader';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

type CorrelationType = 'positive' | 'negative' | 'null';

const generateCorrelatedData = (type: CorrelationType, points: number = 50) => {
    return Array.from({ length: points }, () => {
        const x = Math.random() * 100;
        let y;
        const noise = (Math.random() - 0.5) * 40;
        switch (type) {
            case 'positive':
                y = x + noise;
                break;
            case 'negative':
                y = 100 - x + noise;
                break;
            case 'null':
                y = Math.random() * 100;
                break;
        }
        return { x: Math.max(0, x), y: Math.max(0, y) };
    });
};

const CorrelationConceptSection: React.FC = () => {
    const [correlationType, setCorrelationType] = useState<CorrelationType>('positive');
    const data = useMemo(() => generateCorrelatedData(correlationType), [correlationType]);

    const getButtonClass = (type: CorrelationType) => {
        return correlationType === type
            ? 'bg-indigo-500 text-white'
            : 'bg-gray-700 hover:bg-gray-600 text-gray-300';
    };

    return (
        <SectionWrapper id="concepto">
            <SectionHeader 
                title="2. El Concepto de Correlación"
                subtitle="Entendiendo cómo las variables se mueven juntas."
            />
            <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div className="bg-gray-800/50 p-6 rounded-lg">
                    <div className="flex justify-center space-x-2 mb-4">
                        <button onClick={() => setCorrelationType('positive')} className={`px-4 py-2 rounded-md transition ${getButtonClass('positive')}`}>Positiva</button>
                        <button onClick={() => setCorrelationType('negative')} className={`px-4 py-2 rounded-md transition ${getButtonClass('negative')}`}>Negativa</button>
                        <button onClick={() => setCorrelationType('null')} className={`px-4 py-2 rounded-md transition ${getButtonClass('null')}`}>Nula</button>
                    </div>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#4A5568" />
                                <XAxis type="number" dataKey="x" name="Variable X" stroke="#A0AEC0" />
                                <YAxis type="number" dataKey="y" name="Variable Y" stroke="#A0AEC0" />
                                <Tooltip cursor={{ strokeDasharray: '3 3' }} contentStyle={{ backgroundColor: '#2D3748', border: '1px solid #4A5568' }}/>
                                <Scatter name="Datos" data={data} fill="#818CF8" />
                            </ScatterChart>
                        </ResponsiveContainer>
                    </div>
                </div>
                <div className="space-y-6 text-gray-300 text-lg">
                    <p>Una <strong>correlación</strong> es una medida estadística que expresa hasta qué punto dos variables están relacionadas linealmente (es decir, cambian juntas a un ritmo constante).</p>
                    <ul className="space-y-4">
                        <li><strong>Correlación Positiva:</strong> Cuando una variable aumenta, la otra también tiende a aumentar.</li>
                        <li><strong>Correlación Negativa:</strong> Cuando una variable aumenta, la otra tiende a disminuir.</li>
                        <li><strong>Correlación Nula:</strong> No hay una relación aparente entre las variables.</li>
                    </ul>
                    <div className="mt-6 p-4 border-l-4 border-yellow-400 bg-yellow-400/10 rounded-r-lg">
                        <h4 className="font-bold text-yellow-300">Correlación no implica Causalidad</h4>
                        <p className="text-yellow-200">Es crucial recordar que el hecho de que dos variables estén correlacionadas no significa que una cause la otra. Podría haber un tercer factor influyendo en ambas.</p>
                    </div>
                </div>
            </div>
        </SectionWrapper>
    );
};

export default CorrelationConceptSection;
