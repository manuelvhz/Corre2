
import React, { useState, useMemo } from 'react';
import SectionWrapper from '../SectionWrapper';
import SectionHeader from '../SectionHeader';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ZAxis, Label } from 'recharts';

type DataSetName = 'financiero' | 'medico' | 'marketing';

interface DataPoint { x: number; y: number; z: number; }
interface DataSet { 
    name: string; 
    description: string; 
    data: DataPoint[]; 
    xLabel: string; 
    yLabel: string; 
}

const generateData = (correlation: number, size: number): DataPoint[] => {
    return Array.from({ length: size }, () => {
        const x = Math.random() * 100;
        const noise = (Math.random() - 0.5) * (1 - Math.abs(correlation)) * 100;
        const y = (x * correlation) + (50 * (1 - correlation)) + noise;
        return { x: Math.max(0, Math.min(100, x)), y: Math.max(0, Math.min(100, y)), z: Math.random() * 200 + 50 };
    });
};


const datasets: Record<DataSetName, DataSet> = {
    financiero: {
        name: "Financiero",
        description: "Relación entre riesgo de inversión y retorno potencial. Generalmente, a mayor riesgo, mayor es el retorno esperado.",
        data: generateData(0.7, 80),
        xLabel: "Riesgo de Inversión",
        yLabel: "Retorno Potencial (%)"
    },
    medico: {
        name: "Médico",
        description: "Relación entre horas de ejercicio semanales y nivel de colesterol. Más ejercicio tiende a correlacionarse con un menor colesterol.",
        data: generateData(-0.6, 80),
        xLabel: "Horas de Ejercicio Semanales",
        yLabel: "Colesterol (mg/dL)"
    },
    marketing: {
        name: "Marketing",
        description: "Relación entre inversión en publicidad y número de ventas. Se espera una correlación positiva, aunque con rendimientos decrecientes.",
        data: generateData(0.5, 80),
        xLabel: "Inversión en Publicidad ($)",
        yLabel: "Número de Ventas"
    }
};

const InteractiveVizSection: React.FC = () => {
    const [activeDataset, setActiveDataset] = useState<DataSetName>('financiero');
    const currentData = datasets[activeDataset];
    
    const getButtonClass = (name: DataSetName) => {
        return activeDataset === name
            ? 'bg-indigo-500 text-white'
            : 'bg-gray-700 hover:bg-gray-600 text-gray-300';
    };

    return (
        <SectionWrapper id="visualizaciones">
            <SectionHeader 
                title="4. Visualizaciones Interactivas"
                subtitle="Explora conjuntos de datos simulados y observa las correlaciones en acción."
            />
             <div className="bg-gray-800/50 p-6 md:p-8 rounded-lg">
                <div className="flex flex-wrap justify-center gap-2 mb-6">
                    {Object.keys(datasets).map((key) => (
                        <button key={key} onClick={() => setActiveDataset(key as DataSetName)} className={`px-4 py-2 rounded-md transition text-sm md:text-base ${getButtonClass(key as DataSetName)}`}>
                            Ejemplo {datasets[key as DataSetName].name}
                        </button>
                    ))}
                </div>
                <div className="grid lg:grid-cols-3 gap-8 items-center">
                    <div className="lg:col-span-2 h-96">
                        <ResponsiveContainer width="100%" height="100%">
                            <ScatterChart margin={{ top: 20, right: 30, bottom: 20, left: 20 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#4A5568" />
                                <XAxis type="number" dataKey="x" name={currentData.xLabel} stroke="#A0AEC0" >
                                     <Label value={currentData.xLabel} position="insideBottom" offset={-15} fill="#A0AEC0" />
                                </XAxis>
                                <YAxis type="number" dataKey="y" name={currentData.yLabel} stroke="#A0AEC0" >
                                    <Label value={currentData.yLabel} angle={-90} position="insideLeft" offset={-10} fill="#A0AEC0" style={{ textAnchor: 'middle' }} />
                                </YAxis>
                                <ZAxis type="number" dataKey="z" range={[50, 400]} name="magnitud" />
                                <Tooltip cursor={{ strokeDasharray: '3 3' }} contentStyle={{ backgroundColor: '#2D3748', border: '1px solid #4A5568' }} />
                                <Scatter name={currentData.name} data={currentData.data} fillOpacity={0.7} fill="#818CF8" />
                            </ScatterChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="text-center lg:text-left">
                        <h3 className="text-2xl font-bold text-white mb-2">{currentData.name}</h3>
                        <p className="text-gray-300">{currentData.description}</p>
                    </div>
                </div>
            </div>
        </SectionWrapper>
    );
};

export default InteractiveVizSection;
