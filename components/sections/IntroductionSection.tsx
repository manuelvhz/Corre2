
import React from 'react';
import SectionWrapper from '../SectionWrapper';
import SectionHeader from '../SectionHeader';

const ClusteringAnimation: React.FC = () => (
    <div className="w-full max-w-md mx-auto h-64 relative bg-gray-800/50 rounded-lg p-4 overflow-hidden">
        <style>{`
            @keyframes cluster1 {
                0% { transform: translate(0px, 0px); }
                100% { transform: translate(-50px, -40px); }
            }
            @keyframes cluster2 {
                0% { transform: translate(0px, 0px); }
                100% { transform: translate(60px, 50px); }
            }
             @keyframes cluster3 {
                0% { transform: translate(0px, 0px); }
                100% { transform: translate(-30px, 70px); }
            }
        `}</style>
        {/* Initial scattered points */}
        <div className="absolute top-1/2 left-1/2 w-3 h-3 bg-cyan-400 rounded-full -translate-x-1/2 -translate-y-1/2 animate-[cluster1_3s_ease-in-out_forwards]"></div>
        <div className="absolute top-1/3 left-1/3 w-3 h-3 bg-cyan-400 rounded-full animate-[cluster1_3s_ease-in-out_forwards]"></div>
        <div className="absolute top-2/3 left-1/2 w-3 h-3 bg-cyan-400 rounded-full animate-[cluster1_3s_ease-in-out_forwards]"></div>
        
        <div className="absolute top-1/4 left-3/4 w-3 h-3 bg-violet-400 rounded-full animate-[cluster2_3s_ease-in-out_forwards]"></div>
        <div className="absolute top-1/2 left-2/3 w-3 h-3 bg-violet-400 rounded-full animate-[cluster2_3s_ease-in-out_forwards]"></div>
        <div className="absolute top-2/3 left-3/4 w-3 h-3 bg-violet-400 rounded-full animate-[cluster2_3s_ease-in-out_forwards]"></div>

        <div className="absolute top-3/4 left-1/4 w-3 h-3 bg-pink-400 rounded-full animate-[cluster3_3s_ease-in-out_forwards]"></div>
        <div className="absolute top-1/2 left-1/4 w-3 h-3 bg-pink-400 rounded-full animate-[cluster3_3s_ease-in-out_forwards]"></div>
        <div className="absolute top-2/3 left-1/3 w-3 h-3 bg-pink-400 rounded-full animate-[cluster3_3s_ease-in-out_forwards]"></div>
    </div>
);


const IntroductionSection: React.FC = () => {
    return (
        <SectionWrapper id="introduccion">
            <SectionHeader 
                title="1. IA y Aprendizaje No Supervisado"
                subtitle="El punto de partida para descubrir patrones sin que nadie le diga a la máquina qué buscar."
            />
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="space-y-6 text-gray-300 text-lg leading-relaxed">
                    <p>La <strong>Inteligencia Artificial (IA)</strong> es un campo de la informática que enseña a las máquinas a pensar, aprender y tomar decisiones como los humanos. Una de sus ramas más fascinantes es el <strong>Aprendizaje No Supervisado</strong>.</p>
                    <p>A diferencia de otros métodos, aquí no le damos a la IA datos etiquetados con la "respuesta correcta". En su lugar, el algoritmo explora los datos por sí mismo, buscando estructuras, patrones y relaciones ocultas. Es como darle un rompecabezas sin la imagen de la caja y pedirle que agrupe las piezas que se parecen.</p>
                </div>
                <div>
                    <ClusteringAnimation />
                    <p className="text-center mt-4 text-gray-400 italic">La IA agrupa datos similares sin etiquetas previas.</p>
                </div>
            </div>
        </SectionWrapper>
    );
};

export default IntroductionSection;
