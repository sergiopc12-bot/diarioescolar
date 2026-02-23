
import React, { useState } from 'react';
import { Student, User } from '../types';
import { MOCK_STUDENTS } from '../mockData';

const Management: React.FC = () => {
  const [tab, setTab] = useState<'alunos' | 'professores'>('alunos');
  const [students, setStudents] = useState<Student[]>(MOCK_STUDENTS);
  const [isAdding, setIsAdding] = useState(false);

  // Mock de professores para a lista
  const [professors] = useState([
    { id: '1', nome: 'Ricardo Almeida', email: 'ricardo@escola.gov.br', disciplina: 'Matemática', ativo: true },
    { id: '2', nome: 'Maria Silva', email: 'maria@escola.gov.br', disciplina: 'Português', ativo: true },
    { id: '3', nome: 'João Castro', email: 'joao@escola.gov.br', disciplina: 'História', ativo: false },
  ]);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Gestão Escolar</h2>
          <p className="text-slate-500 text-sm">Controle de registros da U.E.R. D. João VI</p>
        </div>
        <button 
          onClick={() => setIsAdding(true)}
          className="bg-blue-600 text-white px-5 py-2.5 rounded-xl font-bold flex items-center gap-2 hover:bg-blue-700 transition-all shadow-lg shadow-blue-100"
        >
          <i className="fas fa-plus"></i> Novo Cadastro
        </button>
      </div>

      {/* Tabs Navigation */}
      <div className="flex border-b border-slate-200">
        <button 
          onClick={() => setTab('alunos')}
          className={`px-6 py-3 font-bold text-sm transition-all border-b-2 ${tab === 'alunos' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
        >
          <i className="fas fa-user-graduate mr-2"></i> Alunos
        </button>
        <button 
          onClick={() => setTab('professores')}
          className={`px-6 py-3 font-bold text-sm transition-all border-b-2 ${tab === 'professores' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
        >
          <i className="fas fa-chalkboard-teacher mr-2"></i> Professores
        </button>
      </div>

      {/* Content Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-6 py-4 font-bold text-slate-700 uppercase tracking-wider text-[10px]">Nome</th>
              <th className="px-6 py-4 font-bold text-slate-700 uppercase tracking-wider text-[10px]">
                {tab === 'alunos' ? 'Matrícula' : 'E-mail'}
              </th>
              <th className="px-6 py-4 font-bold text-slate-700 uppercase tracking-wider text-[10px]">
                {tab === 'alunos' ? 'Série/Turma' : 'Disciplina'}
              </th>
              <th className="px-6 py-4 font-bold text-slate-700 uppercase tracking-wider text-[10px]">Status</th>
              <th className="px-6 py-4 font-bold text-slate-700 uppercase tracking-wider text-[10px] text-right">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {tab === 'alunos' ? (
              students.map(s => (
                <tr key={s.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 font-semibold text-slate-800">{s.nome}</td>
                  <td className="px-6 py-4 text-slate-500 font-mono">{s.matricula}</td>
                  <td className="px-6 py-4">
                    <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded font-medium">{s.serie} {s.turma}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${s.status === 'Ativo' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
                      {s.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right space-x-2">
                    <button className="text-slate-400 hover:text-blue-600"><i className="fas fa-edit"></i></button>
                    <button className="text-slate-400 hover:text-red-600"><i className="fas fa-trash"></i></button>
                  </td>
                </tr>
              ))
            ) : (
              professors.map(p => (
                <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 font-semibold text-slate-800">{p.nome}</td>
                  <td className="px-6 py-4 text-slate-500">{p.email}</td>
                  <td className="px-6 py-4">
                    <span className="bg-blue-50 text-blue-600 px-2 py-0.5 rounded font-medium">{p.disciplina}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${p.ativo ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>
                      {p.ativo ? 'Ativo' : 'Inativo'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right space-x-2">
                    <button className="text-slate-400 hover:text-blue-600"><i className="fas fa-edit"></i></button>
                    <button className="text-slate-400 hover:text-red-600"><i className="fas fa-trash"></i></button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Modal Simulado de Cadastro */}
      {isAdding && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-[60]">
          <div className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl animate-in zoom-in-95 duration-200">
            <h3 className="text-xl font-bold mb-6">Cadastrar Novo {tab === 'alunos' ? 'Aluno' : 'Professor'}</h3>
            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setIsAdding(false); }}>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-1">Nome Completo</label>
                <input type="text" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" placeholder="Digite o nome..." />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">{tab === 'alunos' ? 'Matrícula' : 'CPF'}</label>
                  <input type="text" className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none" placeholder="000.000..." />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-1">{tab === 'alunos' ? 'Turma' : 'Turno'}</label>
                  <select className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl outline-none">
                    <option>Opção 1</option>
                    <option>Opção 2</option>
                  </select>
                </div>
              </div>
              <div className="pt-4 flex gap-3">
                <button type="button" onClick={() => setIsAdding(false)} className="flex-1 py-3 text-slate-500 font-bold hover:bg-slate-50 rounded-xl transition-all">Cancelar</button>
                <button type="submit" className="flex-1 py-3 bg-blue-600 text-white font-bold rounded-xl shadow-lg shadow-blue-100">Salvar Registro</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Management;
