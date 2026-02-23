
import React from 'react';
import { SCHOOL_INFO } from '../constants';
import { Class } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface Props {
  classes: Class[];
  onSelectClass: (c: Class) => void;
}

const Dashboard: React.FC<Props> = ({ classes, onSelectClass }) => {
  const data = [
    { name: '6º A', media: 7.2, aprovados: 85 },
    { name: '7º B', media: 6.8, aprovados: 78 },
    { name: '8º C', media: 8.1, aprovados: 92 },
  ];

  return (
    <div className="space-y-8 p-4">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-blue-700 to-indigo-900 rounded-2xl p-8 text-white shadow-xl">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold mb-2">Painel de Gestão 2026</h1>
            <p className="text-blue-100 max-w-md">Bem-vindo, Professor. Organize seu ensino e acompanhe o progresso da U.E.R. D. João VI em tempo real.</p>
          </div>
          <div className="hidden lg:block bg-white/10 p-4 rounded-full backdrop-blur-md">
             <i className="fas fa-school text-5xl opacity-80"></i>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Classes List */}
        <div className="lg:col-span-1 space-y-4">
          <h3 className="text-lg font-bold text-slate-700 flex items-center gap-2">
            <i className="fas fa-chalkboard-teacher text-blue-600"></i>
            Suas Turmas
          </h3>
          {classes.map(c => (
            <div 
              key={c.id}
              onClick={() => onSelectClass(c)}
              className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm hover:shadow-md hover:border-blue-300 cursor-pointer transition-all group"
            >
              <div className="flex justify-between items-start mb-3">
                <span className="bg-blue-50 text-blue-700 text-xs font-bold px-2 py-1 rounded uppercase">
                  {c.turno}
                </span>
                <i className="fas fa-chevron-right text-slate-300 group-hover:text-blue-500 transition-colors"></i>
              </div>
              <h4 className="text-xl font-bold text-slate-800">{c.serie} - {c.nome}</h4>
              <p className="text-slate-500 text-sm font-medium">{c.disciplina}</p>
              <div className="mt-4 flex items-center gap-4 text-xs text-slate-400">
                <span className="flex items-center gap-1"><i className="fas fa-users"></i> 32 Alunos</span>
                <span className="flex items-center gap-1"><i className="fas fa-book-open"></i> 1º Bimestre</span>
              </div>
            </div>
          ))}
        </div>

        {/* Performance Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-slate-700">Desempenho Geral</h3>
            <select className="bg-slate-50 border border-slate-200 rounded-lg text-sm px-3 py-1 outline-none">
              <option>Média de Notas</option>
              <option>Frequência</option>
            </select>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" />
                <YAxis domain={[0, 10]} />
                <Tooltip />
                <Bar dataKey="media" radius={[4, 4, 0, 0]}>
                  {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.media > 7 ? '#10b981' : '#3b82f6'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-4">
            <div className="text-center p-4 bg-slate-50 rounded-xl">
              <p className="text-2xl font-bold text-blue-600">7.4</p>
              <p className="text-xs text-slate-500 uppercase font-bold tracking-tighter">Média Escola</p>
            </div>
            <div className="text-center p-4 bg-slate-50 rounded-xl">
              <p className="text-2xl font-bold text-emerald-600">82%</p>
              <p className="text-xs text-slate-500 uppercase font-bold tracking-tighter">Aprovação</p>
            </div>
            <div className="text-center p-4 bg-slate-50 rounded-xl">
              <p className="text-2xl font-bold text-orange-600">14</p>
              <p className="text-xs text-slate-500 uppercase font-bold tracking-tighter">Em Recuperação</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
