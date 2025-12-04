import React, { useState } from 'react';
import { MetricsDashboard } from './components/MetricsDashboard';
import { PlansSection } from './components/PlansSection';
import { VideoGenerator } from './components/VideoGenerator';

const ShowbtLogo = () => {
  return (
    <div className="flex flex-col items-center justify-center select-none">
      <div className="flex items-center tracking-tighter leading-none">
        {/* SH - Outline Style */}
        <span className="text-6xl md:text-8xl font-black text-transparent" style={{ WebkitTextStroke: '2px white' }}>
          SH
        </span>
        
        {/* O - Tennis Ball Icon */}
        <div className="relative w-12 h-12 md:w-20 md:h-20 mx-1">
           <div className="absolute inset-0 bg-showbt-orange rounded-full overflow-hidden">
             <div className="absolute w-[140%] h-[140%] border-4 border-white rounded-full top-[-20%] left-[-75%] opacity-90"></div>
             <div className="absolute w-[140%] h-[140%] border-4 border-white rounded-full bottom-[-20%] right-[-75%] opacity-90"></div>
           </div>
        </div>

        {/* W - Outline Style */}
        <span className="text-6xl md:text-8xl font-black text-transparent" style={{ WebkitTextStroke: '2px white' }}>
          W
        </span>

        {/* BT - Solid Style */}
        <span className="text-6xl md:text-8xl font-black text-white ml-1">
          BT
        </span>
      </div>
      
      {/* Subtitle */}
      <div className="text-xs md:text-base font-bold tracking-[0.3em] text-white mt-2 uppercase">
        Beach Tennis TV
      </div>
    </div>
  );
};

function App() {
  const [logoError, setLogoError] = useState(false);

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-showbt-orange selection:text-black">
      
      {/* Header / Hero */}
      <header className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[url('https://picsum.photos/1920/600')] bg-cover bg-center opacity-30"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent"></div>
        
        <div className="container mx-auto px-6 pt-20 pb-12 relative z-10 text-center">
          <div className="flex justify-center mb-8 h-28 md:h-40 items-center">
            {/* Prioridade: Arquivo logo.jpg conforme solicitado */}
            {!logoError ? (
              <img 
                src="/logo.jpg" 
                alt="SHOWBT Beach Tennis TV" 
                className="h-full w-auto object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-300 rounded-lg"
                onError={() => setLogoError(true)}
              />
            ) : (
              <div className="hover:scale-105 transition-transform duration-300">
                <ShowbtLogo />
              </div>
            )}
          </div>
          
          <div className="inline-block px-6 py-2 border border-showbt-orange text-showbt-orange rounded-full text-sm font-bold uppercase tracking-widest bg-black/50 backdrop-blur-sm">
            Media Kit 2026
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-16">
        
        {/* Intro Text extracted from PDF Mission */}
        <section className="max-w-4xl mx-auto text-center mb-20">
          <p className="text-2xl md:text-3xl leading-relaxed font-light text-gray-200">
            <span className="text-showbt-orange text-5xl font-serif">"</span>
            Promover o Beach Tennis com uma equipe de profissionais renomados e apaixonados pelo esporte, oferecendo conteúdo consistente e relevante.
            <span className="text-showbt-orange text-5xl font-serif">"</span>
          </p>
        </section>

        {/* Video Generator - Key Feature */}
        <section className="mb-24">
          <VideoGenerator />
        </section>

        {/* Analytics Dashboard */}
        <section>
          <h2 className="text-3xl font-black italic mb-8 flex items-center gap-4">
             <span className="w-12 h-1 bg-showbt-orange"></span>
             DADOS & INSIGHTS
          </h2>
          <MetricsDashboard />
        </section>

        {/* Sponsorship Plans */}
        <section className="py-12">
           <PlansSection />
        </section>

        {/* Contact Footer extracted from PDF */}
        <footer className="mt-20 border-t border-white/10 pt-12 pb-20 text-center">
           <h3 className="text-4xl font-black italic mb-2">OBRIGADO</h3>
           <p className="text-gray-400 mb-8">Entre em contato para fechar sua cota.</p>
           
           <div className="flex flex-col md:flex-row justify-center items-center gap-8">
             <div className="flex items-center gap-3">
               <div className="w-12 h-12 bg-showbt-orange rounded-full flex items-center justify-center text-black">
                 <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
               </div>
               <div className="text-left">
                 <div className="text-xs text-gray-400 uppercase">Telefone</div>
                 <div className="font-bold text-lg">(21) 98580-8806</div>
               </div>
             </div>
             
             <div className="flex items-center gap-3">
               <div className="w-12 h-12 bg-white text-black rounded-full flex items-center justify-center">
                 <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
               </div>
               <div className="text-left">
                 <div className="text-xs text-gray-400 uppercase">Contato</div>
                 <div className="font-bold text-lg">João Nunan</div>
               </div>
             </div>
           </div>
        </footer>

      </main>
    </div>
  );
}

export default App;