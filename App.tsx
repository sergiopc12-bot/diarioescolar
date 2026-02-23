
import React, { useState } from 'react';
import { Class, User } from './types';
import { MOCK_CLASSES, MOCK_USER, MOCK_STUDENTS, INITIAL_GRADES } from './mockData';
import { SCHOOL_INFO } from './constants';
import Dashboard from './components/Dashboard';
import DiaryTable from './components/DiaryTable';
import Login from './components/Login';
import Management from './components/Management';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState<'dashboard' | 'diary' | 'management'>('dashboard');
  const [selectedClass, setSelectedClass] = useState<Class | null>(null);

  const handleLogin = (email: string) => {
    // Simulação de login
    setIsAuthenticated(true);
    setUser({ ...MOCK_USER, email });
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUser(null);
    setCurrentView('dashboard');
  };

  const handleSelectClass = (cls: Class) => {
    setSelectedClass(cls);
    setCurrentView('diary');
  };

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Sidebar / Sidebar equivalent for Mobile */}
      <nav className="bg-slate-900 text-white p-4 sticky top-0 z-40 shadow-lg flex justify-between items-center no-print">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setCurrentView('dashboard')}
            className="bg-blue-600 w-10 h-10 rounded-lg flex items-center justify-center font-bold text-xl shadow-lg hover:rotate-12 transition-transform"
          >
            D
          </button>
          <div>
            <h1 className="text-lg font-bold leading-none">Diário João VI</h1>
            <p className="text-[10px] text-slate-400 uppercase tracking-widest font-medium">{SCHOOL_INFO.nome}</p>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-6">
          <button 
            onClick={() => setCurrentView('dashboard')}
            className={`text-sm font-bold transition-all flex items-center gap-2 ${currentView === 'dashboard' ? 'text-blue-400' : 'text-slate-400 hover:text-white'}`}
          >
            <i className="fas fa-chart-pie"></i> Painel
          </button>
          <button 
            onClick={() => setCurrentView('management')}
            className={`text-sm font-bold transition-all flex items-center gap-2 ${currentView === 'management' ? 'text-blue-400' : 'text-slate-400 hover:text-white'}`}
          >
            <i className="fas fa-users-cog"></i> Gestão
          </button>
          
          <div className="h-6 w-px bg-slate-700 mx-2"></div>

          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-xs font-bold text-white leading-none">{user?.nome}</p>
              <p className="text-[10px] text-slate-500 font-bold uppercase mt-1 tracking-tighter">{user?.perfil}</p>
            </div>
            <button 
              onClick={handleLogout}
              className="w-10 h-10 rounded-xl bg-slate-800 hover:bg-red-900/40 text-slate-400 hover:text-red-400 transition-all flex items-center justify-center"
              title="Sair"
            >
              <i className="fas fa-sign-out-alt"></i>
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto py-8 px-4 sm:px-6 lg:px-8">
        
        {/* Navigation Breadcrumb */}
        {currentView !== 'dashboard' && (
          <div className="mb-6 flex items-center gap-2 text-xs no-print font-bold uppercase tracking-wider">
            <button 
              onClick={() => setCurrentView('dashboard')}
              className="text-slate-400 hover:text-blue-600 transition-colors"
            >
              <i className="fas fa-home"></i> Home
            </button>
            <i className="fas fa-chevron-right text-[8px] text-slate-300"></i>
            <span className="text-slate-800">
              {currentView === 'diary' ? `Diário: ${selectedClass?.serie} ${selectedClass?.nome}` : 'Gestão Escolar'}
            </span>
          </div>
        )}

        {currentView === 'dashboard' && (
          <Dashboard classes={MOCK_CLASSES} onSelectClass={handleSelectClass} />
        )}

        {currentView === 'diary' && selectedClass && (
          <div className="animate-in slide-in-from-bottom-4 duration-500">
             <DiaryTable 
                students={MOCK_STUDENTS} 
                initialGrades={INITIAL_GRADES} 
                activeClass={selectedClass} 
             />
          </div>
        )}

        {currentView === 'management' && (
          <div className="animate-in slide-in-from-right-4 duration-300">
             <Management />
          </div>
        )}
      </main>

      {/* Footer (No print) */}
      <footer className="bg-white border-t border-slate-200 py-6 text-center text-[10px] text-slate-400 no-print font-bold uppercase tracking-[0.2em]">
        <p>© 2026 U.E.R. D. João VI • SÃO LUÍS GONZAGA DO MARANHÃO – MA</p>
      </footer>
    </div>
  );
};

export default App;
