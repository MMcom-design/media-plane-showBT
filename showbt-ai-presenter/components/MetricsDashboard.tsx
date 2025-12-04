import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';

const audienceData = [
  { name: 'Mulheres', value: 46, color: '#F28C00' },
  { name: 'Homens', value: 54, color: '#FFFFFF' },
];

const growthData = [
  { name: '2021', value: 400000 },
  { name: '2023', value: 1100000 },
];

export const MetricsDashboard: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
      {/* Audience Demographics */}
      <div className="bg-showbt-gray p-6 rounded-2xl border border-showbt-orange/20">
        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
          <span className="w-2 h-8 bg-showbt-orange rounded-full"></span>
          Público Alvo
        </h3>
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="w-full h-48">
             <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={audienceData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {audienceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#000', border: '1px solid #333' }}
                    itemStyle={{ color: '#fff' }}
                  />
                </PieChart>
             </ResponsiveContainer>
          </div>
          <div className="flex flex-col gap-4 min-w-[150px]">
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 rounded-full bg-white"></div>
              <div>
                <div className="text-2xl font-bold">54%</div>
                <div className="text-sm text-gray-400">Homens</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 rounded-full bg-showbt-orange"></div>
              <div>
                <div className="text-2xl font-bold">46%</div>
                <div className="text-sm text-gray-400">Mulheres</div>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-6 pt-6 border-t border-white/10 flex justify-between text-center text-sm text-gray-300">
           <div>
              <div className="font-bold text-white mb-1">35-45 Anos</div>
              <div>Faixa Etária</div>
           </div>
           <div>
              <div className="font-bold text-white mb-1">Grad. Completa</div>
              <div>Escolaridade</div>
           </div>
           <div>
              <div className="font-bold text-white mb-1">Classe A/B</div>
              <div>Renda</div>
           </div>
        </div>
      </div>

      {/* Market Growth */}
      <div className="bg-showbt-gray p-6 rounded-2xl border border-showbt-orange/20">
        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
          <span className="w-2 h-8 bg-showbt-orange rounded-full"></span>
          Crescimento do Esporte
        </h3>
        <div className="flex items-end gap-2 mb-4">
           <span className="text-5xl font-bold text-showbt-orange">+175%</span>
           <span className="text-gray-400 mb-2">de crescimento em 2 anos</span>
        </div>
        <p className="text-gray-300 mb-6 text-sm leading-relaxed">
          O Beach Tennis é uma das modalidades esportivas que mais cresce no Brasil.
          O país já possui mais de 1 milhão de praticantes e se prepara para sediar grandes eventos mundiais.
        </p>
        <div className="w-full h-32">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={growthData}>
              <XAxis dataKey="name" stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis hide />
              <Tooltip 
                 cursor={{fill: 'rgba(255,255,255,0.1)'}}
                 contentStyle={{ backgroundColor: '#000', border: '1px solid #333' }}
              />
              <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                {growthData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={index === 1 ? '#F28C00' : '#444'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};