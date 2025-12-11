export enum Goal {
  HYPERTROPHY = "Hipertrofia",
  WEIGHT_LOSS = "Perda de Peso",
  STRENGTH = "Força Pura",
  ENDURANCE = "Resistência",
  FLEXIBILITY = "Flexibilidade & Mobilidade"
}

export enum ExperienceLevel {
  BEGINNER = "Iniciante",
  INTERMEDIATE = "Intermediário",
  ADVANCED = "Avançado"
}

export enum Gender {
  MALE = "Masculino",
  FEMALE = "Feminino",
  OTHER = "Outro"
}

export interface WeightEntry {
  date: string;
  weight: number;
}

export interface WorkoutLog {
  date: string;
  dayName: string;
  feedback?: string;
}

export interface TeacherProfile {
  name: string;
  email: string;
}

export interface UserProfile {
  id: string; // Unique ID for the student
  email: string; // Login email
  password?: string; // Login password (optional for backward compatibility in types, but required in form)
  name: string;
  age: number;
  gender: Gender;
  height: number; // cm
  weight: number; // kg
  medicalRestrictions: string; // Medical notes
  goal: Goal;
  level: ExperienceLevel;
  daysAvailable: number; // 3 to 6
  equipment: string;
  createdAt: string;
  weightHistory: WeightEntry[];
  workoutLogs: WorkoutLog[];
}

export interface Exercise {
  id?: string; // Add ID for editing reference
  name: string;
  sets: string;
  reps: string;
  muscleGroup: string;
  restTime: string; // e.g., "60s"
  notes: string;
  videoSearchQuery: string; // To generate YouTube link
}

export interface DayWorkout {
  dayName: string; // e.g., "Segunda-feira" or "Dia 1"
  focus: string; // e.g., "Peito e Tríceps"
  isRestDay: boolean;
  exercises: Exercise[];
}

export interface WeeklyPlan {
  planName: string;
  description: string;
  schedule: DayWorkout[];
}