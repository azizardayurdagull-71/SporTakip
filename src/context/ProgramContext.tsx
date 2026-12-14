import React, { createContext, useContext, useState, ReactNode } from 'react';
import { WorkoutProgram, ProgramExercise } from '../types';

interface ProgramContextType {
  programs: WorkoutProgram[];
  addProgram: (name: string, targetDay: string, exercise: Omit<ProgramExercise, 'id'>) => void;
  deleteProgram: (id: string) => void;
}

const ProgramContext = createContext<ProgramContextType | undefined>(undefined);

export function ProgramProvider({ children }: { children: ReactNode }) {
  const [programs, setPrograms] = useState<WorkoutProgram[]>([]);

  const addProgram = (
    name: string,
    targetDay: string,
    exercise: Omit<ProgramExercise, 'id'>,
  ) => {
    const newProgram: WorkoutProgram = {
      id: Date.now().toString(),
      name: name.trim(),
      targetDay: targetDay.trim(),
      exercises: [
        {
          id: `${Date.now()}-ex`,
          name: exercise.name.trim(),
          sets: exercise.sets,
          reps: exercise.reps,
        },
      ],
      createdAt: new Date().toISOString(),
    };

    setPrograms((prev) => [newProgram, ...prev]);
  };

  const deleteProgram = (id: string) => {
    setPrograms((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <ProgramContext.Provider value={{ programs, addProgram, deleteProgram }}>
      {children}
    </ProgramContext.Provider>
  );
}

export function usePrograms(): ProgramContextType {
  const context = useContext(ProgramContext);
  if (!context) {
    throw new Error('usePrograms, ProgramProvider içinde kullanılmalıdır.');
  }
  return context;
}