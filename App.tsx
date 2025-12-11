import React, { useState } from 'react';
import { Onboarding } from './components/Onboarding';
import { WeeklySchedule } from './components/WeeklySchedule';
import { Loader } from './components/Loader';
import { StudentList } from './components/StudentList';
import { StudentDashboard } from './components/StudentDashboard';
import { TeacherAuth } from './components/TeacherAuth';
import { TeacherStudentDashboard } from './components/TeacherStudentDashboard';
import { UserProfile, WeeklyPlan, TeacherProfile } from './types';
import { generateWorkoutPlan } from './services/geminiService';

type ViewState = 'LIST' | 'ADD_STUDENT' | 'VIEW_PLAN_TEACHER' | 'STUDENT_DASHBOARD';
type UserRole = 'TEACHER' | 'STUDENT';
type TeacherTab = 'PROGRESS' | 'PLAN';

const App: React.FC = () => {
  // Auth State
  const [currentTeacher, setCurrentTeacher] = useState<TeacherProfile | null>(null);
  
  // App State
  const [role, setRole] = useState<UserRole>('TEACHER');
  const [view, setView] = useState<ViewState>('LIST');
  const [teacherTab, setTeacherTab] = useState<TeacherTab>('PROGRESS');
  
  const [students, setStudents] = useState<UserProfile[]>([]);
  const [selectedStudent, setSelectedStudent] = useState<UserProfile | null>(null);
  const [studentToEdit, setStudentToEdit] = useState<UserProfile | null>(null);
  const [plans, setPlans] = useState<Record<string, WeeklyPlan>>({}); // Map student ID to plan
  
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loginError, setLoginError] = useState<string | null>(null);

  // --- AUTH ACTIONS ---

  const handleTeacherLogin = (teacher: TeacherProfile) => {
    setCurrentTeacher(teacher);
    setRole('TEACHER');
    setView('LIST');
    setLoginError(null);
  };

  const handleStudentLoginAttempt = (email: string, password: string) => {
      // Find student by email (case insensitive)
      const student = students.find(s => s.email.toLowerCase() === email.toLowerCase());
      
      if (student) {
          if (student.password === password) {
              setSelectedStudent(student);
              setRole('STUDENT');
              setView('STUDENT_DASHBOARD');
              setCurrentTeacher(null); // Ensure teacher is logged out
              setLoginError(null);
          } else {
              setLoginError('Senha incorreta. Tente novamente.');
          }
      } else {
          setLoginError('Aluno não encontrado com este email. Verifique se o cadastro foi realizado pelo professor.');
      }
  };

  const handleLogout = () => {
    setCurrentTeacher(null);
    setSelectedStudent(null);
    setRole('TEACHER');
    setView('LIST');
    setLoginError(null);
  };

  // --- TEACHER ACTIONS ---

  const handleCreateStudent = async (profile: UserProfile) => {
    // Check for duplicate email
    if (students.some(s => s.email.toLowerCase() === profile.email.toLowerCase() && s.id !== profile.id)) {
        setError("Já existe um aluno cadastrado com este email.");
        return;
    }

    setIsLoading(true);
    setError(null);
    try {
      const plan = await generateWorkoutPlan(profile);
      
      const newProfile: UserProfile = {
          ...profile,
          weightHistory: [{ date: new Date().toISOString(), weight: profile.weight }],
          workoutLogs: []
      };

      setPlans(prev => ({ ...prev, [profile.id]: plan }));
      setStudents(prev => [...prev, newProfile]);
      
      setSelectedStudent(newProfile);
      setTeacherTab('PLAN'); // Default to plan on creation
      setView('VIEW_PLAN_TEACHER');
    } catch (err) {
      console.error(err);
      setError("Ocorreu um erro ao gerar o treino. Verifique os dados e tente novamente.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdateStudentData = (updatedProfile: UserProfile) => {
    // Keep existing password if not updated in form
    const existingStudent = students.find(s => s.id === updatedProfile.id);
    const finalProfile = { ...updatedProfile };
    
    if (existingStudent && !updatedProfile.password) {
        finalProfile.password = existingStudent.password;
    }

    setStudents(prev => prev.map(s => s.id === finalProfile.id ? finalProfile : s));
    setStudentToEdit(null);
    setView('LIST');
  };

  const handleFormSubmit = (profile: UserProfile) => {
      if (studentToEdit) {
          handleUpdateStudentData(profile);
      } else {
          handleCreateStudent(profile);
      }
  };

  const handleSelectStudentForTeacher = (student: UserProfile) => {
    setSelectedStudent(student);
    setTeacherTab('PROGRESS'); // Default to dashboard when selecting
    if (plans[student.id]) {
        setView('VIEW_PLAN_TEACHER');
    } else {
        setView('VIEW_PLAN_TEACHER'); 
    }
  };

  const handleEditClick = (student: UserProfile) => {
      setStudentToEdit(student);
      setError(null);
      setView('ADD_STUDENT');
  };

  const handleRegeneratePlan = async () => {
    if (!selectedStudent) return;
    
    if (window.confirm(`Deseja criar uma NOVA ficha de treino para ${selectedStudent.name}? A ficha atual será substituída.`)) {
        setIsLoading(true);
        setError(null);
        try {
            const plan = await generateWorkoutPlan(selectedStudent);
            setPlans(prev => ({ ...prev, [selectedStudent.id]: plan }));
        } catch (err) {
            setError("Erro ao regenerar treino.");
        } finally {
            setIsLoading(false);
        }
    }
  };

  // Update plan manually (Teacher editing)
  const handleUpdatePlan = (updatedPlan: WeeklyPlan) => {
      if (selectedStudent) {
          setPlans(prev => ({ ...prev, [selectedStudent.id]: updatedPlan }));
      }
  };

  // --- STUDENT ACTIONS ---

  const handleLogWeight = (weight: number) => {
      if (!selectedStudent) return;

      const updatedStudent = {
          ...selectedStudent,
          weightHistory: [
              ...selectedStudent.weightHistory,
              { date: new Date().toISOString(), weight: weight }
          ]
      };

      setStudents(prev => prev.map(s => s.id === selectedStudent.id ? updatedStudent : s));
      setSelectedStudent(updatedStudent); // Update local selected state
  };

  const handleLogWorkout = (dayName: string) => {
      if (!selectedStudent) return;

      const updatedStudent = {
          ...selectedStudent,
          workoutLogs: [
              ...selectedStudent.workoutLogs,
              { date: new Date().toISOString(), dayName: dayName }
          ]
      };

      setStudents(prev => prev.map(s => s.id === selectedStudent.id ? updatedStudent : s));
      setSelectedStudent(updatedStudent);
      alert(`Treino de ${dayName} registrado com sucesso! 🔥`);
  };

  // --- RENDER LOGIC ---

  const isAuthenticated = currentTeacher !== null || (role === 'STUDENT' && selectedStudent !== null);

  if (!isAuthenticated) {
    return (
        <TeacherAuth 
            onTeacherLogin={handleTeacherLogin} 
            onStudentLogin={handleStudentLoginAttempt}
            loginError={loginError}
        />
    );
  }

  const renderContent = () => {
    if (isLoading) return <Loader />;

    // --- STUDENT VIEW ---
    if (role === 'STUDENT') {
        if (!selectedStudent) return null; // Should not happen if authenticated

        return (
            <StudentDashboard 
                student={selectedStudent}
                plan={plans[selectedStudent.id]}
                onLogWeight={handleLogWeight}
                onLogWorkout={handleLogWorkout}
            />
        );
    }

    // --- TEACHER VIEW ---

    if (view === 'LIST') {
        return (
            <StudentList 
                students={students} 
                onSelectStudent={handleSelectStudentForTeacher}
                onAddStudent={() => {
                    setStudentToEdit(null);
                    setError(null);
                    setView('ADD_STUDENT');
                }}
                onEditStudent={handleEditClick}
            />
        );
    }

    if (view === 'ADD_STUDENT') {
        return (
            <div className="w-full">
                {error && (
                    <div className="max-w-xl mx-auto mb-6 p-4 bg-red-900/20 border border-red-800 text-red-200 rounded-lg text-sm text-center">
                        {error}
                    </div>
                )}
                <Onboarding 
                    key={studentToEdit ? studentToEdit.id : 'new'} 
                    initialData={studentToEdit}
                    onSubmit={handleFormSubmit} 
                    onCancel={() => {
                        setStudentToEdit(null);
                        setView('LIST');
                    }}
                    isLoading={isLoading} 
                />
            </div>
        );
    }

    if (view === 'VIEW_PLAN_TEACHER' && selectedStudent) {
        return (
            <div className="w-full relative max-w-5xl mx-auto">
                <button 
                    onClick={() => setView('LIST')}
                    className="absolute -top-10 left-0 z-10 flex items-center text-slate-400 hover:text-white transition-colors text-sm"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
                    </svg>
                    Voltar para Alunos
                </button>
                
                <div className="mt-2 mb-6">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
                         <div>
                            <h2 className="text-3xl font-bold text-white flex items-center">
                                {selectedStudent.name}
                                <span className="ml-3 text-xs bg-slate-800 border border-slate-700 text-slate-300 px-2 py-1 rounded">
                                    {selectedStudent.goal}
                                </span>
                            </h2>
                            <p className="text-slate-400 text-sm mt-1">{selectedStudent.email}</p>
                         </div>
                    </div>

                    {/* Tabs */}
                    <div className="flex border-b border-slate-800 mb-6">
                        <button 
                            onClick={() => setTeacherTab('PROGRESS')}
                            className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${teacherTab === 'PROGRESS' ? 'border-emerald-500 text-emerald-400' : 'border-transparent text-slate-400 hover:text-white'}`}
                        >
                            Dashboard & Progresso
                        </button>
                        <button 
                            onClick={() => setTeacherTab('PLAN')}
                            className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${teacherTab === 'PLAN' ? 'border-emerald-500 text-emerald-400' : 'border-transparent text-slate-400 hover:text-white'}`}
                        >
                            Ficha de Treino
                        </button>
                    </div>

                    {/* Tab Content */}
                    {teacherTab === 'PROGRESS' ? (
                        <TeacherStudentDashboard student={selectedStudent} />
                    ) : (
                        plans[selectedStudent.id] ? (
                            <WeeklySchedule 
                                plan={plans[selectedStudent.id]} 
                                userRole="TEACHER"
                                onReset={handleRegeneratePlan} 
                                onUpdatePlan={handleUpdatePlan}
                            />
                        ) : (
                             <div className="text-center py-10 bg-slate-900 rounded-xl border border-slate-800">
                                <p className="text-slate-400 mb-4">Nenhuma ficha de treino gerada para este aluno.</p>
                                <button 
                                    onClick={handleRegeneratePlan}
                                    className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded shadow transition-colors"
                                >
                                    Gerar Treino com IA
                                </button>
                            </div>
                        )
                    )}
                </div>
            </div>
        );
    }

    return null;
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col font-sans">
      {/* Navbar */}
      <nav className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div 
            className="flex items-center space-x-2 cursor-pointer"
            onClick={() => {
                if (role === 'TEACHER') setView('LIST');
                else if (role === 'STUDENT' && selectedStudent) setView('STUDENT_DASHBOARD');
            }}
          >
            <div className={`h-8 w-8 rounded-lg flex items-center justify-center shadow-lg transition-colors ${role === 'TEACHER' ? 'bg-gradient-to-br from-emerald-400 to-cyan-500 shadow-emerald-500/20' : 'bg-gradient-to-br from-blue-500 to-indigo-600 shadow-blue-500/20'}`}>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
            <span className="font-bold text-xl tracking-tight text-white hidden sm:inline">FitGenius <span className={`text-base font-normal ${role === 'TEACHER' ? 'text-emerald-400' : 'text-blue-400'}`}>{role === 'TEACHER' ? 'Pro' : 'Student'}</span></span>
          </div>
          
          <div className="flex items-center space-x-4">
             {/* User Info / Logout */}
             <div className="flex items-center space-x-3 bg-slate-900 rounded-full pl-4 pr-1 py-1 border border-slate-800">
                <span className="text-sm font-medium text-slate-300 hidden md:block">
                  Olá, {role === 'TEACHER' && currentTeacher ? currentTeacher.name : (selectedStudent ? selectedStudent.name.split(' ')[0] : 'Visitante')}
                </span>
                
                <button 
                    onClick={handleLogout}
                    className="bg-red-900/30 hover:bg-red-900/50 text-red-400 p-2 rounded-full transition-colors"
                    title="Sair"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                    </svg>
                </button>
             </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-grow flex items-start justify-center p-4 sm:p-6 w-full">
        {renderContent()}
      </main>

      {/* Footer */}
      <footer className="py-6 text-center text-slate-600 text-sm border-t border-slate-900 bg-slate-950">
        <p>© {new Date().getFullYear()} FitGenius AI. Plataforma Inteligente.</p>
      </footer>
    </div>
  );
};

export default App;