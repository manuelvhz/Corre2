
import React, { useEffect, useRef } from 'react';

const AnimatedBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: { x: number; y: number; vx: number; vy: number; radius: number }[] = [];
    
    const resizeCanvas = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);


    const createParticles = () => {
      particles = [];
      const numParticles = Math.floor(canvas.width / 40);
      for (let i = 0; i < numParticles; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          radius: Math.random() * 1.5 + 0.5,
        });
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = 'rgba(200, 200, 255, 0.5)';
      
      particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
      });

      ctx.strokeStyle = 'rgba(129, 140, 248, 0.2)';
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 150) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(draw);
    };
    
    createParticles();
    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute top-0 left-0 w-full h-full z-0" />;
};


interface HeaderProps {
    onExploreClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onExploreClick }) => {
  return (
    <header className="relative h-screen flex items-center justify-center text-center overflow-hidden">
        <AnimatedBackground />
        <div className="relative z-10 p-4">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white uppercase tracking-wider text-glow">
                Correlations en Aprendizaje No Supervisado
            </h1>
            <p className="mt-6 text-lg md:text-xl max-w-3xl mx-auto text-gray-300">
                Descubre cómo la inteligencia artificial encuentra relaciones ocultas en los datos.
            </p>
            <button
                onClick={onExploreClick} 
                className="mt-10 px-8 py-4 bg-indigo-500 text-white font-semibold rounded-full shadow-lg hover:bg-indigo-600 transition-transform transform hover:scale-105 duration-300 ease-in-out">
                Comenzar a Explorar
            </button>
        </div>
        <div className="absolute bottom-10 w-full text-center z-10">
            <span className="animate-bounce inline-block text-white text-3xl">↓</span>
        </div>
    </header>
  );
};

export default Header;
