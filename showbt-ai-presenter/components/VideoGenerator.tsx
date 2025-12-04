import React, { useState, useEffect } from 'react';
import { generatePromoVideo } from '../services/geminiService';
import { VideoStatus } from '../types';

export const VideoGenerator: React.FC = () => {
  const [status, setStatus] = useState<VideoStatus>(VideoStatus.IDLE);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loadingMessage, setLoadingMessage] = useState("Iniciando...");

  // Rotate loading messages to keep user engaged during generation
  useEffect(() => {
    if (status === VideoStatus.GENERATING) {
      const messages = [
        "Analisando dados do PDF...",
        "Extraindo métricas de crescimento (+175%)...",
        "Renderizando cenas de Beach Tennis...",
        "Aplicando identidade visual SHOWBT...",
        "Finalizando edição em 1080p...",
        "Quase pronto..."
      ];
      let i = 0;
      setLoadingMessage(messages[0]);
      const interval = setInterval(() => {
        i = (i + 1) % messages.length;
        setLoadingMessage(messages[i]);
      }, 8000);
      return () => clearInterval(interval);
    }
  }, [status]);

  const handleGenerate = async () => {
    try {
      setStatus(VideoStatus.GENERATING);
      setError(null);
      const url = await generatePromoVideo();
      setVideoUrl(url);
      setStatus(VideoStatus.COMPLETED);
    } catch (err: any) {
      setStatus(VideoStatus.ERROR);
      setError(err.message || "Failed to generate video");
    }
  };

  return (
    <div className="bg-gradient-to-r from-gray-900 to-black rounded-3xl overflow-hidden border border-showbt-orange/30 shadow-[0_0_50px_rgba(242,140,0,0.15)] relative">
      
      {/* Decorative Circles */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-showbt-orange/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

      <div className="relative z-10 p-8 md:p-12 flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1 space-y-6">
          <div className="inline-block bg-showbt-orange/20 text-showbt-orange px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-2">
            AI Powered Presentation
          </div>
          <h2 className="text-4xl md:text-5xl font-black italic leading-tight">
            VÍDEO <span className="text-showbt-orange">APRESENTAÇÃO</span>
          </h2>
          <p className="text-gray-400 max-w-md">
            Gere um vídeo apresentação exclusivo baseada na análise do seu PDF. A IA irá criar um comercial destacando o crescimento de 175%, o público de 1 milhão e a identidade vibrante do SHOWBT.
          </p>
          
          {status === VideoStatus.IDLE && (
            <button 
              onClick={handleGenerate}
              className="group relative px-8 py-4 bg-showbt-orange text-black font-bold text-lg rounded-xl overflow-hidden hover:scale-105 transition-transform"
            >
              <span className="relative z-10 flex items-center gap-2">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                GERAR APRESENTAÇÃO
              </span>
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
            </button>
          )}

          {status === VideoStatus.GENERATING && (
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-4 text-showbt-orange animate-pulse">
                 <div className="w-6 h-6 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
                 <span className="font-bold text-lg">{loadingMessage}</span>
              </div>
              <p className="text-xs text-gray-500 pl-10">Isso pode levar alguns minutos para garantir qualidade 1080p.</p>
            </div>
          )}

          {status === VideoStatus.ERROR && (
            <div className="text-red-500 bg-red-900/20 p-4 rounded-lg border border-red-900/50">
              <p className="font-bold">Erro na geração:</p>
              <p className="text-sm">{error}</p>
              <button onClick={() => setStatus(VideoStatus.IDLE)} className="text-white underline mt-2 text-sm">Tentar novamente</button>
            </div>
          )}
        </div>

        <div className="flex-1 w-full max-w-lg aspect-video bg-black rounded-xl overflow-hidden border border-white/10 shadow-2xl relative group">
           {videoUrl ? (
             <video 
               src={videoUrl} 
               controls 
               autoPlay 
               loop 
               className="w-full h-full object-cover"
             />
           ) : (
             <div 
               className="absolute inset-0 flex flex-col items-center justify-center text-white bg-cover bg-center"
               style={{ 
                 backgroundImage: "url('https://images.unsplash.com/photo-1592398555136-1e031e457f5c?q=80&w=1080&auto=format&fit=crop')"
               }}
             >
                <div className="absolute inset-0 bg-black/60 transition-opacity group-hover:bg-black/50"></div>
                
                <div className="relative z-10 flex flex-col items-center">
                  {status === VideoStatus.GENERATING ? (
                    <>
                      <div className="text-6xl mb-4 animate-bounce drop-shadow-md">🎾</div>
                      <div className="text-sm tracking-widest uppercase text-center px-4 font-bold drop-shadow-lg">
                        Criando Apresentação<br/>SHOWBT MEDIA KIT
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="w-20 h-20 rounded-full border-2 border-white/80 flex items-center justify-center mb-4 group-hover:border-showbt-orange group-hover:bg-black/50 transition-all cursor-pointer backdrop-blur-sm shadow-lg">
                        <div className="w-0 h-0 border-l-[20px] border-l-white border-y-[12px] border-y-transparent ml-2 group-hover:border-l-showbt-orange transition-colors"></div>
                      </div>
                      <p className="text-sm font-bold uppercase tracking-widest drop-shadow-lg">Prévia da Apresentação</p>
                    </>
                  )}
                </div>
             </div>
           )}
        </div>
      </div>
    </div>
  );
};