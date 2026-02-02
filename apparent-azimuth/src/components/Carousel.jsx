import { useState } from 'react';

const services = [
  {
    title: "Monitoramento por Câmeras",
    description: "Instalação de sistemas IP de alta definição com acesso remoto pelo celular.",
    image: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?q=80&w=1000&auto=format&fit=crop"
  },
  {
    title: "Alarmes Inteligentes",
    description: "Sensores de movimento e abertura conectados 24h com sua central.",
    image: "https://images.unsplash.com/photo-1558002038-1055907df827?q=80&w=1000&auto=format&fit=crop"
  },
  {
    title: "Controle de Acesso",
    description: "Fechaduras eletrônicas e biometria para condomínios e empresas.",
    image: "https://images.unsplash.com/photo-1517520287167-4bbf64a00d66?q=80&w=1000&auto=format&fit=crop"
  }
];

export default function Carousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === services.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? services.length - 1 : prev - 1));
  };

  return (
    <div id="servicos" className="relative w-full max-w-5xl mx-auto px-4 py-12">
      <div className="relative h-[400px] md:h-[500px] overflow-hidden rounded-xl bg-slate-100 shadow-sm">
        {/* Imagem e Conteúdo */}
        <div 
          className="absolute inset-0 transition-opacity duration-700 ease-in-out"
          style={{ backgroundImage: `url(${services[currentIndex].image})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent"></div>
          
          <div className="absolute bottom-0 left-0 p-8 md:p-12 text-white">
            <h3 className="text-3xl font-bold mb-2">{services[currentIndex].title}</h3>
            <p className="text-lg text-slate-200 max-w-md">{services[currentIndex].description}</p>
          </div>
        </div>

        {/* Botões de Navegação */}
        <button onClick={prevSlide} className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 backdrop-blur-md p-3 rounded-full text-white transition">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <button onClick={nextSlide} className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 backdrop-blur-md p-3 rounded-full text-white transition">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
        </button>
      </div>

      {/* Indicadores (Dots) */}
      <div className="flex justify-center gap-2 mt-6">
        {services.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`h-2 transition-all rounded-full ${index === currentIndex ? 'w-8 bg-primary' : 'w-2 bg-slate-300'}`}
          />
        ))}
      </div>
    </div>
  );
}