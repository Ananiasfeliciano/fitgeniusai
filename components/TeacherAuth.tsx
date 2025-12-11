import React, { useState } from 'react';
import { TeacherProfile } from '../types';

interface AuthScreenProps {
  onTeacherLogin: (teacher: TeacherProfile) => void;
  onStudentLogin: (email: string, password: string) => void;
  loginError?: string | null;
}

export const TeacherAuth: React.FC<AuthScreenProps> = ({ onTeacherLogin, onStudentLogin, loginError }) => {
  const [roleMode, setRoleMode] = useState<'TEACHER' | 'STUDENT'>('TEACHER');
  
  const [isRegistering, setIsRegistering] = useState(false); // Only for teachers
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const [localError, setLocalError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError('');

    if (roleMode === 'STUDENT') {
        if (!email || !password) {
            setLocalError('Por favor, digite seu email e senha de aluno.');
            return;
        }
        onStudentLogin(email, password);
        return;
    }

    // Teacher Logic
    if (!email || !password || (isRegistering && !name)) {
      setLocalError('Por favor, preencha todos os campos.');
      return;
    }

    if (password.length < 6) {
      setLocalError('A senha deve ter pelo menos 6 caracteres.');
      return;
    }

    const teacherData: TeacherProfile = {
      name: isRegistering ? name : (email.split('@')[0] || 'Treinador'), 
      email: email,
    };

    onTeacherLogin(teacherData);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4">
      <div className="max-w-md w-full bg-slate-900 rounded-2xl border border-slate-800 p-8 shadow-2xl">
        <div className="text-center mb-8">
          <div className={`h-16 w-16 mx-auto flex items-center justify-center rounded-xl shadow-lg mb-4 transition-colors ${roleMode === 'TEACHER' ? 'bg-gradient-to-br from-emerald-400 to-cyan-500 shadow-emerald-500/20' : 'bg-gradient-to-br from-blue-500 to-indigo-600 shadow-blue-500/20'}`}>
             {roleMode === 'TEACHER' ? (
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-9 w-9 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                 </svg>
             ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-9 w-9 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
             )}
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">FitGenius AI</h1>
          <p className="text-slate-400">
              {roleMode === 'TEACHER' ? 'Área do Treinador' : 'Área do Aluno'}
          </p>
        </div>

        {/* Tabs */}
        <div className="flex p-1 bg-slate-800 rounded-lg mb-8">
            <button 
                onClick={() => { setRoleMode('TEACHER'); setLocalError(''); }}
                className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${roleMode === 'TEACHER' ? 'bg-slate-700 text-white shadow' : 'text-slate-400 hover:text-white'}`}
            >
                Sou Professor
            </button>
            <button 
                onClick={() => { setRoleMode('STUDENT'); setLocalError(''); }}
                className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${roleMode === 'STUDENT' ? 'bg-slate-700 text-white shadow' : 'text-slate-400 hover:text-white'}`}
            >
                Sou Aluno
            </button>
        </div>

        {(localError || loginError) && (
          <div className="bg-red-900/20 border border-red-800 text-red-300 px-4 py-2 rounded-lg text-sm mb-6 text-center">
            {localError || loginError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          
          {roleMode === 'TEACHER' && isRegistering && (
            <div className="animate-fadeIn">
              <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wide">Nome Completo</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
                placeholder="Seu nome"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wide">
                {roleMode === 'TEACHER' ? 'E-mail Profissional' : 'Seu E-mail Cadastrado'}
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white outline-none transition-all ${roleMode === 'TEACHER' ? 'focus:ring-2 focus:ring-emerald-500' : 'focus:ring-2 focus:ring-blue-500'}`}
              placeholder="seu@email.com"
            />
          </div>

          <div className="animate-fadeIn">
                <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wide">Senha</label>
                <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className={`w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white outline-none transition-all ${roleMode === 'TEACHER' ? 'focus:ring-2 focus:ring-emerald-500' : 'focus:ring-2 focus:ring-blue-500'}`}
                placeholder="••••••••"
                />
           </div>

          <button
            type="submit"
            className={`w-full font-bold py-3.5 rounded-lg shadow-lg transform transition hover:-translate-y-0.5 active:translate-y-0 ${
                roleMode === 'TEACHER' 
                ? 'bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 shadow-emerald-500/20 text-white' 
                : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-blue-500/20 text-white'
            }`}
          >
            {roleMode === 'TEACHER' 
                ? (isRegistering ? 'Criar Conta' : 'Entrar na Plataforma') 
                : 'Acessar Meu Treino'}
          </button>
        </form>

        {roleMode === 'TEACHER' && (
            <div className="mt-6 text-center">
            <button
                onClick={() => {
                    setIsRegistering(!isRegistering);
                    setLocalError('');
                }}
                className="text-slate-500 hover:text-emerald-400 text-sm font-medium transition-colors"
            >
                {isRegistering 
                ? 'Já tem uma conta? Faça login' 
                : 'Não tem conta? Cadastre-se grátis'}
            </button>
            </div>
        )}
        
        {roleMode === 'STUDENT' && (
            <div className="mt-6 text-center text-xs text-slate-500">
                Peça para seu professor criar seu login e senha.
            </div>
        )}
      </div>
    </div>
  );
};