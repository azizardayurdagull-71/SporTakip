export type RootStackParamList = {
  Login: undefined;
  Register: undefined;
  MainTabs: undefined;
  CreateProgram: { programId?: string } | undefined;
  WorkoutSession: { programId: string; programName: string };
};

export type MainTabParamList = {
  Home: undefined;
  Programs: undefined;
  Exercises: undefined;
  Profile: undefined;
};