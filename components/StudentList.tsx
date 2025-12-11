import React from 'react';
import { UserProfile } from '../types';

interface StudentListProps {
  students: UserProfile[];
  onSelectStudent: (student: UserProfile) => void;
  onAddStudent: () => void;
  onEditStudent: (student: UserProfile) => void;
}

export const StudentList: React.FC<StudentListProps> = ({ students, onSelectStudent, onAddStudent, onEditStudent }) => {
  return (
    <div className="max-w-4xl mx-auto w-full px-4">
      <div className="flex justify-between items-center mb-8">
        <div>
            <h1 className="text-3xl font-bold text-white mb-1">Área do Professor</h1>
            <p className="text-slate-400">Gerencie seus alunos e prescreva treinos.</p>
        </div>
        <button 
          onClick={onAddStudent}
          className="bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-2.5 rounded-lg font-medium shadow-lg shadow-emerald-500/20 transition-all flex items-center space-x-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
          </svg>
          <span>Novo Aluno</span>
        </button>
      </div>

      {students.length === 0 ? (
        <div className="text-center py-16 bg-slate-900 rounded-2xl border border-slate-800 border-dashed">
          <div className="bg-slate-800 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <h3 className="text-xl font-medium text-white mb-2">Nenhum aluno cadastrado</h3>
          <p className="text-slate-400 mb-6 max-w-sm mx-auto">Comece cadastrando seu primeiro aluno para gerar uma ficha de treino personalizada.</p>
          <button onClick={onAddStudent} className="text-emerald-400 hover:text-emerald-300 font-medium underline">
            Cadastrar primeiro aluno
          </button>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {students.map((student) => (
            <div 
              key={student.id} 
              onClick={() => onSelectStudent(student)}
              className="bg-slate-900 border border-slate-800 rounded-xl p-5 cursor-pointer hover:border-emerald-500/50 hover:bg-slate-800 transition-all group relative overflow-hidden"
            >
              <div className="absolute top-2 right-2 flex space-x-2 z-10">
                {/* Botão de Editar */}
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        onEditStudent(student);
                    }}
                    className="p-2 bg-slate-800 text-slate-400 hover:text-emerald-400 hover:bg-slate-700 rounded-full border border-slate-700 transition-colors"
                    title="Editar dados do aluno"
                >
                     <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                    </svg>
                </button>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg flex-shrink-0 ${
                    student.gender === 'Feminino' ? 'bg-pink-900/50 text-pink-400' : 'bg-blue-900/50 text-blue-400'
                }`}>
                    {student.name.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-white text-lg truncate pr-8">{student.name}</h3>
                    <div className="flex flex-wrap gap-2 mt-2">
                        <span className="text-xs bg-slate-800 text-slate-300 px-2 py-1 rounded border border-slate-700">
                            {student.goal}
                        </span>
                        <span className="text-xs bg-slate-800 text-slate-300 px-2 py-1 rounded border border-slate-700">
                            {student.daysAvailable} dias
                        </span>
                    </div>
                    {student.medicalRestrictions && (
                        <div className="mt-3 flex items-center text-xs text-red-400 truncate">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                            </svg>
                            <span className="truncate">Restrições Médicas</span>
                        </div>
                    )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};