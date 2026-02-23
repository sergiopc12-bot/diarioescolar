
import React, { useState } from 'react';
import { SCHOOL_INFO, COLORS } from '../constants';

interface Props {
  onLogin: (email: string, pass: string) => void;
}

const Login: React.FC<Props> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulação de delay de rede
    setTimeout(() => {
      onLogin(email, password);
      setLoading(false);
    }, 800);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 px-4">
      <div className="max-w-md w-full">
        {/* Logo/Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-600 rounded-3xl shadow-2xl shadow-blue-500/30 mb-6 transform -rotate-6">
            <span className="text-white text-4xl font-black">D</span>
          </div>
          <h1 className="text-3xl font-bold text-white tracking-tight">Diário João VI</h1>
          <p className="text-slate-400 mt-2 font-medium uppercase text-xs tracking-[0.2em]">
            {SCHOOL_INFO.nome}
          </p>
        </div>

        {/* Card de Login */}
        <div className="bg-white rounded-3xl p-8 shadow-2xl">
          <h2 className="text-xl font-bold text-slate-800 mb-6">Acesso ao Sistema</h2>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">E-mail Institucional</label>
              <div className="relative">
                <span className="absolute left-3 top-3 text-slate-400">
                  <i className="fas fa-envelope"></i>
                </span>
                <input 
                  type="email" 
                  required
                  placeholder="exemplo@escola.gov.br"
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1">Senha</label>
              <div className="relative">
                <span className="absolute left-3 top-3 text-slate-400">
                  <i className="fas fa-lock"></i>
                </span>
                <input 
                  type="password" 
                  required
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 text-slate-500 cursor-pointer">
                <input type="checkbox" className="rounded text-blue-600" /> Lembrar de mim
              </label>
              <a href="#" className="text-blue-600 font-bold hover:underline">Esqueceu a senha?</a>
            </div>

            <button 
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold shadow-lg shadow-blue-200 transition-all flex items-center justify-center gap-2"
            >
              {loading ? (
                <i className="fas fa-circle-notch fa-spin"></i>
              ) : (
                <>Entrar no Sistema <i className="fas fa-arrow-right"></i></>
              )}
            </button>
          </form>
        </div>

        <p className="text-center text-slate-500 text-sm mt-8">
          Ano Letivo 2026 • Organizando o ensino.
        </p>
      </div>
    </div>
  );
};

export default Login;
