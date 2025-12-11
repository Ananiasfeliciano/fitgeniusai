import React, { useState } from 'react';
import { WeeklyPlan, DayWorkout, Exercise } from '../types';
import { ExerciseItem } from './ExerciseItem';

interface WeeklyScheduleProps {
  plan: WeeklyPlan;
  userRole: 'TEACHER' | 'STUDENT';
  onReset: () => void;
  onUpdatePlan: (updatedPlan: WeeklyPlan) => void;
  onLogWorkout?: (dayName: string) => void;
}

export const WeeklySchedule: React.FC<WeeklyScheduleProps> = ({ 
  plan, 
  userRole, 
  onReset, 
  onUpdatePlan,
  onLogWorkout
}) => {
  const [activeDayIndex, setActiveDayIndex] = useState(0);
  const [isEditing, setIsEditing] = useState(false);

  const activeDay: DayWorkout = plan.schedule[activeDayIndex];

  // Handle exercise update in local state (bubble up on Save)
  const handleExerciseUpdate = (exerciseIndex: number, updatedExercise: Exercise) => {
    const newSchedule = [...plan.schedule];
    newSchedule[activeDayIndex].exercises[exerciseIndex] = updatedExercise;
    onUpdatePlan({ ...plan, schedule: newSchedule });
  };

  const handleFinishEditing = () => {
    setIsEditing(false);
  };

  return (
    <div className="max-w-4xl mx-auto pb-20">
      {/* Header Info */}
      <div className="mb-8 p-6 bg-gradient-to-br from-emerald-900/40 to-slate-900 rounded-2xl border border-emerald-900/50 shadow-lg">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
                <h1 className="text-3xl font-bold text-white mb-2">{plan.planName}</h1>
                <p className="text-slate-400">{plan.description}</p>
            </div>
            {userRole === 'TEACHER' && (
                <div className="flex space-x-2">
                    {!isEditing ? (
                        <>
                             <button 
                                onClick={() => setIsEditing(true)}
                                className="text-sm bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded border border-slate-600 transition-colors flex items-center"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" viewBox="0 0 20 20" fill="currentColor">
                                    <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                                </svg>
                                Editar Treino
                            </button>
                            <button 
                                onClick={onReset}
                                className="text-sm bg-slate-800 hover:bg-red-900/30 hover:border-red-500/50 text-slate-300 hover:text-red-400 px-4 py-2 rounded border border-slate-600 transition-colors"
                            >
                                Regenerar IA
                            </button>
                        </>
                    ) : (
                        <button 
                            onClick={handleFinishEditing}
                            className="text-sm bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 rounded shadow-lg shadow-emerald-500/20 font-medium transition-colors"
                        >
                            Salvar Alterações
                        </button>
                    )}
                </div>
            )}
        </div>
      </div>

      {/* Days Navigation */}
      <div className="sticky top-0 z-20 bg-slate-950/95 backdrop-blur-sm py-2 mb-6 border-b border-slate-800">
        <div className="flex overflow-x-auto pb-2 space-x-2 no-scrollbar px-2 sm:px-0">
          {plan.schedule.map((day, idx) => (
            <button
              key={idx}
              onClick={() => setActiveDayIndex(idx)}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 whitespace-nowrap
                ${activeDayIndex === idx 
                  ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20' 
                  : 'bg-slate-800 text-slate-400 hover:bg-slate-700 border border-slate-700'
                }`}
            >
              {day.dayName}
            </button>
          ))}
        </div>
      </div>

      {/* Active Day Content */}
      <div className="animate-fadeIn px-2 sm:px-0">
        <div className="flex flex-wrap items-center justify-between mb-6 gap-4">
          <h2 className="text-2xl font-bold text-white flex items-center">
            {activeDay.dayName}
            <span className="ml-3 text-sm font-normal text-emerald-400 bg-emerald-400/10 px-3 py-1 rounded-full border border-emerald-400/20">
              {activeDay.focus}
            </span>
          </h2>

          {userRole === 'STUDENT' && !activeDay.isRestDay && (
              <button 
                onClick={() => onLogWorkout && onLogWorkout(activeDay.dayName)}
                className="flex items-center space-x-2 bg-emerald-500 hover:bg-emerald-400 text-white px-4 py-2 rounded-lg font-bold shadow-lg shadow-emerald-500/20 active:transform active:scale-95 transition-all"
              >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span>Concluir Treino</span>
              </button>
          )}
        </div>

        {activeDay.isRestDay ? (
          <div className="flex flex-col items-center justify-center p-12 bg-slate-900 rounded-2xl border border-slate-800 text-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-slate-600 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
            <h3 className="text-xl font-semibold text-slate-200 mb-2">Dia de Descanso</h3>
            <p className="text-slate-400 max-w-md">
              A recuperação é tão importante quanto o treino. Hidrate-se bem e descanse.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="flex justify-between text-xs text-slate-500 uppercase tracking-wider px-4 mb-2">
              <span>Exercício</span>
              <span className="hidden sm:block">Detalhes</span>
            </div>
            {activeDay.exercises.map((exercise, idx) => (
              <ExerciseItem 
                key={idx} 
                exercise={exercise} 
                index={idx} 
                isEditing={isEditing}
                onUpdate={(updated) => handleExerciseUpdate(idx, updated)}
              />
            ))}
            
            {!isEditing && (
                <div className="mt-8 p-4 bg-slate-900 rounded-lg border border-slate-800 flex items-start space-x-3">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-emerald-500 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div className="text-sm text-slate-300">
                    <span className="font-bold text-slate-200 block mb-1">Nota Importante:</span>
                    Sempre faça um aquecimento geral de 5-10 minutos antes de iniciar as séries de trabalho.
                </div>
                </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};