export interface ProgramExercise {
  id: string;
  name: string;
  sets: number;
  reps: number;
}

export interface WorkoutProgram {
  id: string;
  name: string;
  targetDay: string;
  exercises: ProgramExercise[];
  createdAt: string;
}

export interface ValidationResult {
  isValid: boolean;
  error?: string;
}
export interface ApiExercise {
  id: number;
  name: string;
  category: string;
  equipment: string;
  description: string;
}