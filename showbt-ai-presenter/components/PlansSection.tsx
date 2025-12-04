import React from 'react';
import { SponsorshipPlan } from '../types';

const plans: SponsorshipPlan[] = [
  {
    name: "ACE",
    price: 1200,
    quotas: 2,
    color: '#10B981', // Green check equivalent color
    features: ['Anúncio 30 seg', 'Barra Baixo 15 seg', 'Barra Placar 10 seg', 'Carrossel 10 seg']
  },
  {
    name: "SMASH",
    price: 800,
    quotas: 4,
    color: '#F28C00', 
    features: ['Anúncio 30 seg (X)', 'Barra Baixo 15 seg (X)', 'Barra Placar 10 seg', 'Carrossel 10 seg']
  },
  {
    name: "LOB",
    price: 500,
    quotas: 8,
    color: '#EAB308',
    features: ['Anúncio 30 seg (X)', 'Barra Baixo 15 seg (X)', 'Barra Placar 10 seg (X)', 'Carrossel 10 seg']
  }
];

export const PlansSection: React.FC = () => {
  return (
    <div className="mb-16">
      <h2 className="text-3xl font-black italic mb-8 text-center uppercase">Planos de Patrocínio</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
        {plans.map((plan) => {
          const isPopular = plan.name === 'SMASH';
          
          return (
            <div key={plan.name} className={`relative group ${isPopular ? 'z-10' : ''}`}>
              
              {/* Badge for Popular Plan */}
              {isPopular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-showbt-orange text-black font-black text-xs px-4 py-1 rounded-full z-20 shadow-[0_0_15px_rgba(242,140,0,0.6)] tracking-widest uppercase">
                  Mais Popular
                </div>
              )}

              {/* Background Glow Effect */}
              <div className={`absolute inset-0 bg-gradient-to-b from-showbt-orange to-transparent transition-opacity rounded-2xl duration-500
                ${isPopular ? 'opacity-10 group-hover:opacity-30' : 'opacity-0 group-hover:opacity-10'}`}
              ></div>

              {/* Main Card */}
              <div className={`
                bg-showbt-gray rounded-2xl p-8 h-full flex flex-col relative z-10 
                transition-all duration-500 ease-out border
                ${isPopular 
                  ? 'border-showbt-orange/50 shadow-[0_0_20px_rgba(242,140,0,0.1)] group-hover:scale-105 group-hover:shadow-[0_0_50px_rgba(242,140,0,0.4)] group-hover:border-showbt-orange' 
                  : 'border-white/10 group-hover:-translate-y-2 group-hover:border-white/30'
                }
              `}>
                <div className="text-center mb-8">
                  <h3 className={`text-4xl font-black italic mb-2 ${isPopular ? 'text-showbt-orange' : 'text-white'}`}>
                    {plan.name}
                  </h3>
                  <div className="text-sm text-gray-400 font-bold uppercase tracking-wider group-hover:text-white transition-colors">
                    {plan.quotas} Cotas Disponíveis
                  </div>
                </div>
                
                <ul className="flex-1 space-y-4 mb-8">
                  {plan.features.map((feature, i) => {
                    const isExcluded = feature.includes('(X)');
                    return (
                      <li key={i} className={`flex items-center gap-3 text-sm ${isExcluded ? 'text-gray-600 line-through' : 'text-gray-200'}`}>
                         <div className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold ${isExcluded ? 'bg-red-900/50 text-red-500' : 'bg-green-900/50 text-green-400'}`}>
                           {isExcluded ? '✕' : '✓'}
                         </div>
                         {feature.replace(' (X)', '')}
                      </li>
                    );
                  })}
                </ul>

                <div className={`text-center pt-8 border-t ${isPopular ? 'border-showbt-orange/20' : 'border-white/10'}`}>
                  <div className="text-xs text-gray-400 uppercase mb-1">Investimento</div>
                  <div className={`text-3xl font-bold ${isPopular ? 'text-white scale-110 origin-center' : 'text-white'}`}>
                    R$ {plan.price.toLocaleString('pt-BR')},00
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};