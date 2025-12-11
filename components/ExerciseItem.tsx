import React, { useState } from 'react';
import { Exercise } from '../types';

interface ExerciseItemProps {
  exercise: Exercise;
  index: number;
  isEditing: boolean;
  onUpdate: (updatedExercise: Exercise) => void;
}

export const ExerciseItem: React.FC<ExerciseItemProps> = ({ exercise, index, isEditing, onUpdate }) => {
  const [isOpen, setIsOpen] = useState(false);

  // Generate YouTube URL
  const youtubeUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(exercise.videoSearchQuery)}`;

  const handleChange = (field: keyof Exercise, value: string) => {
    onUpdate({ ...exercise, [field]: value });
  };

  if (isEditing) {
    return (
      <div className="bg-slate-800 rounded-xl p-4 border border-slate-700 space-y-3">
        <div className="flex items-center justify-between mb-2">
            <span className="text-emerald-500 font-bold text-sm">Exercício {index + 1}</span>
        </div>
        <div>
            <label className="text-xs text-slate-500 uppercase">Nome do Exercício</label>
            <input 
                type="text" 
                value={exercise.name} 
                onChange={(e) => handleChange('name', e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-white text-sm"
            />
        </div>
        <div className="grid grid-cols-3 gap-2">
            <div>
                <label className="text-xs text-slate-500 uppercase">Séries</label>
                <input 
                    type="text" 
                    value={exercise.sets} 
                    onChange={(e) => handleChange('sets', e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-white text-sm"
                />
            </div>
            <div>
                <label className="text-xs text-slate-500 uppercase">Reps</label>
                <input 
                    type="text" 
                    value={exercise.reps} 
                    onChange={(e) => handleChange('reps', e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-white text-sm"
                />
            </div>
            <div>
                <label className="text-xs text-slate-500 uppercase">Descanso</label>
                <input 
                    type="text" 
                    value={exercise.restTime} 
                    onChange={(e) => handleChange('restTime', e.target.value)}
                    className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-white text-sm"
                />
            </div>
        </div>
        <div>
            <label className="text-xs text-slate-500 uppercase">Observações / Técnica</label>
            <textarea 
                rows={2}
                value={exercise.notes} 
                onChange={(e) => handleChange('notes', e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-white text-sm"
            />
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-800 rounded-xl overflow-hidden border border-slate-700 hover:border-emerald-500/50 transition-colors duration-200">
      <div 
        className="p-4 cursor-pointer flex items-center justify-between"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex items-center space-x-4">
          <div className="flex-shrink-0 w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center text-emerald-400 font-bold border border-slate-600">
            {index + 1}
          </div>
          <div>
            <h3 className="font-bold text-slate-100">{exercise.name}</h3>
            <p className="text-xs text-slate-400 uppercase tracking-wider">{exercise.muscleGroup}</p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <span className="hidden sm:inline-block px-2 py-1 bg-slate-900 rounded text-xs text-slate-300">
            {exercise.sets} Séries
          </span>
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            className={`h-5 w-5 text-slate-400 transform transition-transform ${isOpen ? 'rotate-180' : ''}`} 
            fill="none" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>

      {isOpen && (
        <div className="px-4 pb-4 pt-0 bg-slate-800/50">
          <div className="border-t border-slate-700 pt-3 mt-1 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <div className="grid grid-cols-3 gap-2 text-sm">
                <div className="bg-slate-900 p-2 rounded text-center">
                  <span className="block text-slate-500 text-xs uppercase">Séries</span>
                  <span className="font-semibold text-emerald-400">{exercise.sets}</span>
                </div>
                <div className="bg-slate-900 p-2 rounded text-center">
                  <span className="block text-slate-500 text-xs uppercase">Reps</span>
                  <span className="font-semibold text-emerald-400">{exercise.reps}</span>
                </div>
                <div className="bg-slate-900 p-2 rounded text-center">
                  <span className="block text-slate-500 text-xs uppercase">Descanso</span>
                  <span className="font-semibold text-emerald-400">{exercise.restTime}</span>
                </div>
              </div>
              
              <div>
                <span className="text-xs font-semibold text-slate-400 block mb-1">Dica do Treinador:</span>
                <p className="text-sm text-slate-300 bg-slate-900/50 p-3 rounded-lg border-l-2 border-emerald-500">
                  {exercise.notes}
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-center space-y-2">
              <a 
                href={youtubeUrl} 
                target="_blank" 
                rel="noreferrer"
                className="group relative h-24 bg-slate-900 rounded-lg flex items-center justify-center overflow-hidden border border-slate-600 hover:border-red-500 transition-colors"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-red-600/10 to-transparent"></div>
                <div className="flex flex-col items-center z-10">
                   <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-red-500 group-hover:scale-110 transition-transform" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                  </svg>
                  <span className="text-xs text-slate-300 mt-1 font-medium group-hover:text-white">Ver Vídeo da Execução</span>
                </div>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};