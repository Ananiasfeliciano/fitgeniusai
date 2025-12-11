import React, { useState } from 'react';
import { UserProfile, Goal, ExperienceLevel, Gender } from '../types';

interface OnboardingProps {
  onSubmit: (profile: UserProfile) => void;
  onCancel: () => void;
  isLoading: boolean;
  initialData?: UserProfile | null;
}

export const Onboarding: React.FC<OnboardingProps> = ({ onSubmit, onCancel, isLoading, initialData }) => {
  const isEditing = !!initialData;

  const [profile, setProfile] = useState<UserProfile>(initialData || {
    id: crypto.randomUUID(),
    email: '',
    password: '',
    name: '',
    age: 30,
    gender: Gender.MALE,
    height: 170,
    weight: 70,
    medicalRestrictions: '',
    goal: Goal.HYPERTROPHY,
    level: ExperienceLevel.BEGINNER,
    daysAvailable: 4,
    equipment: 'Academia Completa',
    createdAt: new Date().toISOString(),
    weightHistory: [],
    workoutLogs: []
  });

  const handleChange = (field: keyof UserProfile, value: any) => {
    setProfile(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (profile.name.trim() && profile.email.trim()) {
        onSubmit(profile);
    }
  };

  if (isLoading) return null;

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-white">{isEditing ? 'Editar Aluno' : 'Cadastrar Novo Aluno'}</h1>
            <p className="text-slate-400 text-sm">
                {isEditing ? 'Atualize as informações do aluno.' : 'Preencha a ficha completa para gerar o treino.'}
            </p>
          </div>
          <button onClick={onCancel} className="text-slate-400 hover:text-white transition-colors">
            Cancelar
          </button>
      </div>

      <form onSubmit={handleSubmit} className="bg-slate-900 p-6 sm:p-8 rounded-2xl shadow-xl border border-slate-800 space-y-8">
        
        {/* Dados Pessoais */}
        <div className="space-y-4">
            <h2 className="text-lg font-semibold text-white border-l-4 border-emerald-500 pl-3">1. Dados de Acesso & Pessoais</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wide">Email do Aluno (Login)</label>
                    <input
                        type="email"
                        required
                        value={profile.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-emerald-500 outline-none"
                        placeholder="email@exemplo.com"
                    />
                </div>

                <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wide">Senha de Acesso</label>
                    <input
                        type="text" 
                        required={!isEditing} // Required only on creation
                        value={profile.password || ''}
                        onChange={(e) => handleChange('password', e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-emerald-500 outline-none"
                        placeholder={isEditing ? "Deixe em branco para manter" : "Crie uma senha"}
                    />
                </div>

                <div className="md:col-span-2">
                    <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wide">Nome Completo</label>
                    <input
                        type="text"
                        required
                        value={profile.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-emerald-500 outline-none"
                        placeholder="Nome do aluno"
                    />
                </div>

                <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wide">Idade</label>
                    <input
                        type="number"
                        min="12"
                        max="100"
                        value={profile.age}
                        onChange={(e) => handleChange('age', parseInt(e.target.value))}
                        className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-emerald-500 outline-none"
                    />
                </div>
                <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wide">Gênero</label>
                    <select
                        value={profile.gender}
                        onChange={(e) => handleChange('gender', e.target.value as Gender)}
                        className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-emerald-500 outline-none"
                    >
                        {Object.values(Gender).map(g => (
                            <option key={g} value={g}>{g}</option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wide">Altura (cm)</label>
                    <input
                        type="number"
                        placeholder="170"
                        value={profile.height}
                        onChange={(e) => handleChange('height', parseInt(e.target.value))}
                        className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-emerald-500 outline-none"
                    />
                </div>
                <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wide">Peso (kg)</label>
                    <input
                        type="number"
                        placeholder="70.5"
                        value={profile.weight}
                        onChange={(e) => handleChange('weight', parseFloat(e.target.value))}
                        className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-emerald-500 outline-none"
                    />
                </div>
            </div>
        </div>

        {/* Saúde */}
        <div className="space-y-4">
             <h2 className="text-lg font-semibold text-white border-l-4 border-red-500 pl-3">2. Ficha Médica</h2>
             <div>
                <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wide">
                    Restrições Médicas / Lesões (Opcional)
                </label>
                <textarea
                    rows={3}
                    value={profile.medicalRestrictions}
                    onChange={(e) => handleChange('medicalRestrictions', e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-emerald-500 outline-none placeholder-slate-600"
                    placeholder="Ex: Hérnia de disco L4-L5, condromalácia patelar, cirurgia recente no ombro..."
                />
                <p className="text-xs text-slate-500 mt-1">A IA usará esta informação para evitar exercícios perigosos.</p>
            </div>
        </div>

        {/* Treino */}
        <div className="space-y-4">
            <h2 className="text-lg font-semibold text-white border-l-4 border-emerald-500 pl-3">3. Configuração do Treino</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wide">Objetivo Principal</label>
                    <select
                        value={profile.goal}
                        onChange={(e) => handleChange('goal', e.target.value as Goal)}
                        className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-emerald-500 outline-none"
                    >
                        {Object.values(Goal).map(g => (
                            <option key={g} value={g}>{g}</option>
                        ))}
                    </select>
                </div>
                <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wide">Nível de Experiência</label>
                    <select
                        value={profile.level}
                        onChange={(e) => handleChange('level', e.target.value as ExperienceLevel)}
                        className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-emerald-500 outline-none"
                    >
                        {Object.values(ExperienceLevel).map(l => (
                            <option key={l} value={l}>{l}</option>
                        ))}
                    </select>
                </div>
                
                <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wide">Frequência (Dias/Semana)</label>
                    <select
                        value={profile.daysAvailable}
                        onChange={(e) => handleChange('daysAvailable', parseInt(e.target.value))}
                        className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-emerald-500 outline-none"
                    >
                        {[3, 4, 5, 6].map(d => (
                            <option key={d} value={d}>{d} treinos por semana</option>
                        ))}
                    </select>
                </div>

                <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1 uppercase tracking-wide">Equipamento</label>
                    <input
                        type="text"
                        value={profile.equipment}
                        onChange={(e) => handleChange('equipment', e.target.value)}
                        className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-emerald-500 outline-none"
                        placeholder="Ex: Academia completa"
                    />
                </div>
            </div>
        </div>

        <button
            type="submit"
            disabled={!profile.name || !profile.email}
            className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-white font-bold py-4 rounded-lg shadow-lg shadow-emerald-500/30 transform transition hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-50 disabled:cursor-not-allowed"
        >
            {isEditing ? 'Salvar Alterações' : 'Salvar Aluno e Montar Treino'}
        </button>
      </form>
    </div>
  );
};