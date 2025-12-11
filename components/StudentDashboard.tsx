import React, { useState } from 'react';
import { UserProfile, WeeklyPlan } from '../types';
import { WeeklySchedule } from './WeeklySchedule';

interface StudentDashboardProps {
  student: UserProfile;
  plan: WeeklyPlan | undefined;
  onLogWeight: (weight: number) => void;
  onLogWorkout: (dayName: string) => void;
}

export const StudentDashboard: React.FC<StudentDashboardProps> = ({ 
  student, 
  plan, 
  onLogWeight, 
  onLogWorkout 
}) => {
  const [newWeight, setNewWeight] = useState('');
  const [showWeightForm, setShowWeightForm] = useState(false);

  // Calculate weight difference
  const currentWeight = student.weightHistory.length > 0 
    ? student.weightHistory[student.weightHistory.length - 1].weight 
    : student.weight;
    
  const initialWeight = student.weight;
  const weightDiff = currentWeight - initialWeight;
  const weightDiffColor = weightDiff > 0 ? 'text-red-400' : (weightDiff < 0 ? 'text-emerald-400' : 'text-slate-400');

  const handleWeightSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newWeight) {
        onLogWeight(parseFloat(newWeight));
        setNewWeight('');
        setShowWeightForm(false);
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-4">
        {/* Dashboard Header */}
        <div className="mb-8">
            <h1 className="text-3xl font-bold text-white">Olá, {student.name} 👋</h1>
            <p className="text-slate-400">Bem-vindo à sua área de treino.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {/* Weight Card */}
            <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 relative overflow-hidden">
                <div className="relative z-10">
                    <div className="flex justify-between items-start mb-4">
                        <h3 className="text-slate-400 text-sm font-medium uppercase tracking-wider">Peso Atual</h3>
                        <button 
                            onClick={() => setShowWeightForm(!showWeightForm)}
                            className="text-xs bg-emerald-500/10 text-emerald-400 px-2 py-1 rounded hover:bg-emerald-500/20 transition-colors"
                        >
                            + Pesar
                        </button>
                    </div>
                    
                    {showWeightForm ? (
                        <form onSubmit={handleWeightSubmit} className="flex items-center space-x-2 mt-2">
                            <input 
                                type="number" 
                                step="0.1" 
                                placeholder="Kg"
                                autoFocus
                                value={newWeight}
                                onChange={(e) => setNewWeight(e.target.value)}
                                className="w-24 bg-slate-800 border border-slate-700 rounded px-3 py-2 text-white focus:border-emerald-500 outline-none"
                            />
                            <button type="submit" className="bg-emerald-500 text-white p-2 rounded hover:bg-emerald-600">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                            </button>
                        </form>
                    ) : (
                        <div>
                            <span className="text-4xl font-bold text-white">{currentWeight} <span className="text-xl text-slate-500">kg</span></span>
                            <div className="mt-2 text-sm">
                                <span className={`${weightDiffColor} font-medium`}>
                                    {weightDiff > 0 ? '+' : ''}{weightDiff.toFixed(1)} kg
                                </span>
                                <span className="text-slate-500 ml-1">desde o início</span>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Workouts Completed Card */}
            <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
                 <h3 className="text-slate-400 text-sm font-medium uppercase tracking-wider mb-4">Treinos Realizados</h3>
                 <div className="flex items-end">
                    <span className="text-4xl font-bold text-white">{student.workoutLogs.length}</span>
                    <span className="text-slate-500 mb-1 ml-2">treinos</span>
                 </div>
                 <div className="mt-4 flex space-x-1">
                    {[...Array(5)].map((_, i) => (
                        <div key={i} className={`h-2 flex-1 rounded-full ${i < (student.workoutLogs.length % 5 || (student.workoutLogs.length > 0 ? 5 : 0)) ? 'bg-emerald-500' : 'bg-slate-800'}`}></div>
                    ))}
                 </div>
                 <p className="text-xs text-slate-500 mt-2">Mantenha a constância!</p>
            </div>

            {/* Goal Card */}
            <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
                <h3 className="text-slate-400 text-sm font-medium uppercase tracking-wider mb-4">Objetivo</h3>
                <span className="text-xl font-bold text-white block mb-1">{student.goal}</span>
                <span className="text-sm text-slate-400 block mb-4">Nível: {student.level}</span>
                <div className="w-full bg-slate-800 rounded-full h-2.5">
                    <div className="bg-blue-500 h-2.5 rounded-full" style={{ width: '45%' }}></div>
                </div>
            </div>
        </div>

        {/* History Table (Mini) */}
        {student.weightHistory.length > 0 && (
            <div className="mb-10 bg-slate-900 rounded-xl border border-slate-800 p-6">
                <h3 className="text-white font-bold mb-4">Histórico de Peso</h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-slate-400">
                        <thead className="text-xs text-slate-500 uppercase bg-slate-800/50">
                            <tr>
                                <th className="px-6 py-3 rounded-l-lg">Data</th>
                                <th className="px-6 py-3 rounded-r-lg">Peso (kg)</th>
                            </tr>
                        </thead>
                        <tbody>
                            {student.weightHistory.slice().reverse().slice(0, 5).map((entry, idx) => (
                                <tr key={idx} className="border-b border-slate-800 last:border-0">
                                    <td className="px-6 py-4">{new Date(entry.date).toLocaleDateString()}</td>
                                    <td className="px-6 py-4 font-bold text-emerald-400">{entry.weight} kg</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        )}

        {/* Workout Plan Section */}
        {plan ? (
            <div>
                 <h2 className="text-xl font-bold text-white mb-6 border-l-4 border-emerald-500 pl-3">Sua Ficha de Treino</h2>
                 <WeeklySchedule 
                    plan={plan} 
                    userRole="STUDENT"
                    onReset={() => {}} 
                    onUpdatePlan={() => {}}
                    onLogWorkout={onLogWorkout}
                 />
            </div>
        ) : (
            <div className="text-center py-10 bg-slate-900 rounded-xl">
                <p className="text-slate-400">Seu professor ainda não gerou sua ficha de treino.</p>
            </div>
        )}
    </div>
  );
};