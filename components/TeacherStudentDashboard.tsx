import React from 'react';
import { UserProfile, Goal } from '../types';

interface TeacherStudentDashboardProps {
  student: UserProfile;
}

export const TeacherStudentDashboard: React.FC<TeacherStudentDashboardProps> = ({ student }) => {
  // 1. Calculate Statistics
  const startWeight = student.weight;
  const currentWeight = student.weightHistory.length > 0 
    ? student.weightHistory[student.weightHistory.length - 1].weight 
    : student.weight;
  
  const weightDiff = currentWeight - startWeight;
  const weightChangeColor = weightDiff > 0 
    ? (student.goal === Goal.HYPERTROPHY ? 'text-emerald-400' : 'text-red-400') // Gaining weight is good for hypertrophy
    : (student.goal === Goal.WEIGHT_LOSS ? 'text-emerald-400' : 'text-yellow-400'); // Losing weight is good for weight loss

  // BMI Calculation
  const heightInMeters = student.height / 100;
  const bmi = (currentWeight / (heightInMeters * heightInMeters)).toFixed(1);
  
  let bmiStatus = '';
  let bmiColor = '';
  const bmiVal = parseFloat(bmi);
  if (bmiVal < 18.5) { bmiStatus = 'Abaixo do peso'; bmiColor = 'text-yellow-400'; }
  else if (bmiVal < 24.9) { bmiStatus = 'Peso normal'; bmiColor = 'text-emerald-400'; }
  else if (bmiVal < 29.9) { bmiStatus = 'Sobrepeso'; bmiColor = 'text-orange-400'; }
  else { bmiStatus = 'Obesidade'; bmiColor = 'text-red-400'; }

  // 2. Simple SVG Chart Logic
  const renderWeightChart = () => {
    if (student.weightHistory.length < 2) {
      return (
        <div className="h-40 flex items-center justify-center text-slate-500 text-sm border border-slate-700 border-dashed rounded-lg bg-slate-900/50">
          Dados insuficientes para gerar gráfico.
        </div>
      );
    }

    const weights = student.weightHistory.map(w => w.weight);
    const minWeight = Math.min(...weights, startWeight) - 2;
    const maxWeight = Math.max(...weights, startWeight) + 2;
    const range = maxWeight - minWeight;

    // SVG Dimensions
    const width = 100; // percentages
    const height = 100; // units
    
    // Create Points
    const points = student.weightHistory.map((entry, index) => {
      const x = (index / (student.weightHistory.length - 1)) * 100;
      // Invert Y because SVG 0 is top
      const y = 100 - ((entry.weight - minWeight) / range) * 100; 
      return `${x},${y}`;
    }).join(' ');

    return (
      <div className="relative h-48 w-full bg-slate-900 rounded-lg p-4 border border-slate-800 overflow-hidden">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full overflow-visible">
          {/* Grid lines (simplified) */}
          <line x1="0" y1="0" x2="100" y2="0" stroke="#334155" strokeWidth="0.5" strokeDasharray="2" />
          <line x1="0" y1="50" x2="100" y2="50" stroke="#334155" strokeWidth="0.5" strokeDasharray="2" />
          <line x1="0" y1="100" x2="100" y2="100" stroke="#334155" strokeWidth="0.5" strokeDasharray="2" />
          
          {/* The Line */}
          <polyline 
            fill="none" 
            stroke="#10b981" 
            strokeWidth="2" 
            points={points} 
            vectorEffect="non-scaling-stroke"
          />
          
          {/* Dots */}
          {student.weightHistory.map((entry, index) => {
             const x = (index / (student.weightHistory.length - 1)) * 100;
             const y = 100 - ((entry.weight - minWeight) / range) * 100;
             return (
               <circle key={index} cx={x} cy={y} r="1.5" fill="#fff" className="hover:r-2 transition-all" />
             );
          })}
        </svg>
        <div className="absolute bottom-2 right-4 text-xs text-slate-500">
           Evolução temporal
        </div>
      </div>
    );
  };

  return (
    <div className="animate-fadeIn space-y-6">
      
      {/* Cards Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Weight Card */}
        <div className="bg-slate-800 p-5 rounded-xl border border-slate-700 shadow-sm">
          <h3 className="text-slate-400 text-xs uppercase font-bold tracking-wider mb-2">Peso Atual</h3>
          <div className="flex items-end">
            <span className="text-3xl font-bold text-white">{currentWeight} <span className="text-lg font-normal text-slate-500">kg</span></span>
          </div>
          <div className="mt-2 flex items-center text-sm">
             <span className={`${weightChangeColor} font-bold mr-2`}>
                {weightDiff > 0 ? '+' : ''}{weightDiff.toFixed(1)} kg
             </span>
             <span className="text-slate-500">desde o início ({startWeight}kg)</span>
          </div>
        </div>

        {/* BMI Card */}
        <div className="bg-slate-800 p-5 rounded-xl border border-slate-700 shadow-sm">
          <h3 className="text-slate-400 text-xs uppercase font-bold tracking-wider mb-2">IMC Estimado</h3>
          <div className="flex items-end">
            <span className="text-3xl font-bold text-white">{bmi}</span>
          </div>
          <div className="mt-2 text-sm">
             <span className={`${bmiColor} font-bold`}>{bmiStatus}</span>
          </div>
        </div>

         {/* Frequency Card */}
         <div className="bg-slate-800 p-5 rounded-xl border border-slate-700 shadow-sm">
          <h3 className="text-slate-400 text-xs uppercase font-bold tracking-wider mb-2">Assiduidade</h3>
          <div className="flex items-end">
            <span className="text-3xl font-bold text-white">{student.workoutLogs.length}</span>
            <span className="text-slate-500 ml-2 mb-1">treinos</span>
          </div>
          <div className="mt-2 text-sm text-slate-500">
             Registrados na plataforma
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Chart Section */}
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
          <h3 className="text-white font-bold mb-4 flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-emerald-500" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clipRule="evenodd" />
            </svg>
            Gráfico de Evolução de Peso
          </h3>
          {renderWeightChart()}
        </div>

        {/* Recent History */}
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700">
          <h3 className="text-white font-bold mb-4 flex items-center">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-blue-500" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
            </svg>
            Atividade Recente
          </h3>
          
          <div className="space-y-4 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
            {student.workoutLogs.length === 0 && student.weightHistory.length <= 1 ? (
                <p className="text-slate-500 text-sm italic">Nenhuma atividade recente registrada.</p>
            ) : (
                <>
                {/* Interleave logs if real app, for now just show workout logs */}
                {student.workoutLogs.slice().reverse().slice(0, 5).map((log, idx) => (
                    <div key={`w-${idx}`} className="flex items-start border-l-2 border-blue-500 pl-3 py-1">
                        <div>
                            <p className="text-sm text-slate-300 font-medium">Treino Concluído: {log.dayName}</p>
                            <p className="text-xs text-slate-500">{new Date(log.date).toLocaleDateString()} às {new Date(log.date).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
                        </div>
                    </div>
                ))}
                {student.weightHistory.slice().reverse().slice(0, 3).map((log, idx) => {
                    // Skip initial weight if it matches creation date approximately, but show for history
                    return (
                        <div key={`we-${idx}`} className="flex items-start border-l-2 border-emerald-500 pl-3 py-1">
                            <div>
                                <p className="text-sm text-slate-300 font-medium">Pesagem: {log.weight}kg</p>
                                <p className="text-xs text-slate-500">{new Date(log.date).toLocaleDateString()}</p>
                            </div>
                        </div>
                    )
                })}
                </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};