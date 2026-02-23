
import React, { useState, useEffect } from 'react';
import { Student, GradeEntry, Class } from '../types';
import { SCHOOL_INFO } from '../constants';
import { getPedagogicalInsight } from '../services/gemini';

interface Props {
  students: Student[];
  initialGrades: GradeEntry[];
  activeClass: Class;
}

const DiaryTable: React.FC<Props> = ({ students, initialGrades, activeClass }) => {
  const [grades, setGrades] = useState<GradeEntry[]>(initialGrades);
  const [activeBimestre, setActiveBimestre] = useState<1 | 2 | 3 | 4>(1);
  const [loadingAI, setLoadingAI] = useState<string | null>(null);
  const [insight, setInsight] = useState<{ name: string, text: string } | null>(null);

  const handleGradeChange = (studentId: string, field: keyof GradeEntry, value: string) => {
    let numVal = parseFloat(value) || 0;
    if (numVal > 10) numVal = 10;
    if (numVal < 0) numVal = 0;

    setGrades(prev => prev.map(g => {
      if (g.idAluno === studentId) {
        const updated = { ...g, [field]: numVal };
        // Recalculate sums
        const soma = (updated.avaliacao || 0) + (updated.atividades || 0) + (updated.trabalho || 0) + (updated.exame || 0);
        const somaFinal = updated.recuperacao ? Math.max(soma, updated.recuperacao) : soma;
        return { ...updated, somaBimestre: soma, somaFinal: somaFinal };
      }
      return g;
    }));
  };

  const handleAIAnalysis = async (student: Student) => {
    const studentGrades = grades.find(g => g.idAluno === student.id);
    if (!studentGrades) return;
    
    setLoadingAI(student.id);
    const text = await getPedagogicalInsight(student.nome, studentGrades);
    setInsight({ name: student.nome, text: text || '' });
    setLoadingAI(null);
  };

  return (
    <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden">
      {/* Header Info */}
      <div className="p-6 bg-slate-50 border-b border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-center md:text-left">
          <h2 className="text-2xl font-bold text-blue-900">{SCHOOL_INFO.nome}</h2>
          <p className="text-sm text-slate-500">{SCHOOL_INFO.endereco} - {SCHOOL_INFO.municipio}</p>
          <div className="mt-2 flex gap-3 text-xs font-semibold uppercase tracking-wider">
            <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">{activeClass.serie} {activeClass.nome}</span>
            <span className="bg-emerald-100 text-emerald-800 px-2 py-1 rounded">{activeClass.disciplina}</span>
            <span className="bg-amber-100 text-amber-800 px-2 py-1 rounded">Ano: {SCHOOL_INFO.anoLetivo}</span>
          </div>
        </div>
        
        <div className="flex gap-1 bg-slate-200 p-1 rounded-lg">
          {[1, 2, 3, 4].map(b => (
            <button
              key={b}
              onClick={() => setActiveBimestre(b as any)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${activeBimestre === b ? 'bg-white shadow-sm text-blue-600' : 'text-slate-600 hover:bg-white/50'}`}
            >
              {b}º Bim
            </button>
          ))}
        </div>
      </div>

      {/* Diary Table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse diary-table text-sm">
          <thead>
            <tr>
              <th className="w-12">Nº</th>
              <th className="text-left px-4 min-w-[200px]">Nome do Aluno</th>
              <th className="w-20">Aval. (0-10)</th>
              <th className="w-20">Ativ. (0-10)</th>
              <th className="w-20">Trab. (0-10)</th>
              <th className="w-20">Exam. (0-10)</th>
              <th className="w-20 bg-blue-50">Soma</th>
              <th className="w-20 bg-orange-50">RP</th>
              <th className="w-20 bg-emerald-50 text-emerald-900 font-bold">Média</th>
              <th className="min-w-[150px]">Observações</th>
              <th className="w-16 no-print">IA</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student, idx) => {
              const studentGrade = grades.find(g => g.idAluno === student.id) || ({} as GradeEntry);
              return (
                <tr key={student.id} className="hover:bg-slate-50 transition-colors">
                  <td className="font-medium text-slate-500">{idx + 1}</td>
                  <td className="text-left px-4 font-semibold text-slate-800">{student.nome}</td>
                  <td>
                    <input 
                      type="number" 
                      step="0.1"
                      value={studentGrade.avaliacao || ''} 
                      onChange={(e) => handleGradeChange(student.id, 'avaliacao', e.target.value)}
                    />
                  </td>
                  <td>
                    <input 
                      type="number" 
                      step="0.1"
                      value={studentGrade.atividades || ''} 
                      onChange={(e) => handleGradeChange(student.id, 'atividades', e.target.value)}
                    />
                  </td>
                  <td>
                    <input 
                      type="number" 
                      step="0.1"
                      value={studentGrade.trabalho || ''} 
                      onChange={(e) => handleGradeChange(student.id, 'trabalho', e.target.value)}
                    />
                  </td>
                  <td>
                    <input 
                      type="number" 
                      step="0.1"
                      value={studentGrade.exame || ''} 
                      onChange={(e) => handleGradeChange(student.id, 'exame', e.target.value)}
                    />
                  </td>
                  <td className="bg-blue-50/50 font-bold text-blue-700">
                    {studentGrade.somaBimestre?.toFixed(1) || '0.0'}
                  </td>
                  <td>
                    <input 
                      type="number" 
                      step="0.1"
                      placeholder="-"
                      className="bg-orange-50/30"
                      value={studentGrade.recuperacao || ''} 
                      onChange={(e) => handleGradeChange(student.id, 'recuperacao', e.target.value)}
                    />
                  </td>
                  <td className="bg-emerald-50/50 font-bold text-emerald-700">
                    {((studentGrade.somaFinal || 0) / 4).toFixed(1)}
                  </td>
                  <td>
                    <input 
                      type="text" 
                      className="text-left px-2"
                      placeholder="Notas pedagógicas..."
                      value={studentGrade.observacoes || ''} 
                      onChange={(e) => handleGradeChange(student.id, 'observacoes', e.target.value)}
                    />
                  </td>
                  <td className="no-print">
                    <button 
                      onClick={() => handleAIAnalysis(student)}
                      disabled={loadingAI === student.id}
                      className="text-purple-600 hover:text-purple-800 disabled:opacity-30 p-1"
                      title="Análise com IA"
                    >
                      {loadingAI === student.id ? (
                        <i className="fas fa-spinner fa-spin"></i>
                      ) : (
                        <i className="fas fa-robot"></i>
                      )}
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Insight Overlay */}
      {insight && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 animate-in fade-in">
          <div className="bg-white rounded-2xl p-8 max-w-lg w-full shadow-2xl">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <i className="fas fa-wand-magic-sparkles text-purple-600"></i>
                Análise Pedagógica: {insight.name}
              </h3>
              <button onClick={() => setInsight(null)} className="text-slate-400 hover:text-slate-600">
                <i className="fas fa-times text-xl"></i>
              </button>
            </div>
            <div className="prose prose-slate prose-sm text-slate-600 space-y-4">
              {insight.text.split('\n').map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
            <div className="mt-8 flex justify-end">
              <button 
                onClick={() => setInsight(null)}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                Entendido
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer Controls */}
      <div className="p-6 bg-white border-t border-slate-200 flex justify-between items-center no-print">
        <p className="text-xs text-slate-400">
          Última sincronização: {new Date().toLocaleTimeString()}
        </p>
        <div className="flex gap-4">
          <button 
            className="flex items-center gap-2 px-4 py-2 border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50 transition-all font-medium"
            onClick={() => window.print()}
          >
            <i className="fas fa-print"></i> Imprimir Relatório
          </button>
          <button className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all font-semibold shadow-md shadow-blue-200">
            <i className="fas fa-save"></i> Salvar Diário
          </button>
        </div>
      </div>
    </div>
  );
};

export default DiaryTable;
