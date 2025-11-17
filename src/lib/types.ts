// Tipos globais da aplicação de fitness/nutrição/coaching

export type DietType = 
  | 'anti-inflamatoria'
  | 'cetogenica'
  | 'plant-based'
  | 'mediterranea'
  | 'paleo'
  | 'low-carb'
  | 'flexivel';

export type TrainingGoal = 
  | 'perda-peso'
  | 'ganho-massa'
  | 'definicao'
  | 'resistencia'
  | 'forca'
  | 'flexibilidade'
  | 'saude-geral';

export type ActivityLevel = 
  | 'sedentario'
  | 'leve'
  | 'moderado'
  | 'intenso'
  | 'muito-intenso';

export interface MedicalCondition {
  id: string;
  name: string;
  description?: string;
  isAutoimmune: boolean;
}

export interface DietaryRestriction {
  id: string;
  name: string;
  type: 'alergia' | 'intolerancia' | 'preferencia' | 'religiosa';
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  age: number;
  gender: 'masculino' | 'feminino' | 'outro';
  height: number; // cm
  activityLevel: ActivityLevel;
  trainingGoals: TrainingGoal[];
  dietType: DietType;
  medicalConditions: MedicalCondition[];
  dietaryRestrictions: DietaryRestriction[];
  createdAt: string;
  updatedAt: string;
}

export interface BodyMetrics {
  id: string;
  userId: string;
  date: string;
  weight: number; // kg
  bodyFatPercentage?: number;
  measurements: {
    arms?: number; // cm
    waist?: number; // cm
    abdomen?: number; // cm
    hips?: number; // cm
    thighs?: number; // cm
  };
  notes?: string;
}

export interface Exercise {
  id: string;
  name: string;
  category: 'forca' | 'cardio' | 'flexibilidade' | 'funcional';
  muscleGroups: string[];
  difficulty: 'iniciante' | 'intermediario' | 'avancado';
  videoUrl?: string;
  gifUrl?: string;
  instructions: string[];
  precautions?: string[];
  adaptationsForConditions?: {
    conditionId: string;
    adaptations: string[];
  }[];
}

export interface WorkoutPlan {
  id: string;
  userId: string;
  name: string;
  description: string;
  startDate: string;
  endDate?: string;
  frequency: number; // dias por semana
  exercises: {
    exerciseId: string;
    sets: number;
    reps: string; // "10-12" ou "30 segundos"
    rest: number; // segundos
    notes?: string;
  }[];
  intensity: 'baixa' | 'moderada' | 'alta';
  createdAt: string;
}

export interface Meal {
  id: string;
  userId: string;
  date: string;
  type: 'pequeno-almoco' | 'almoco' | 'jantar' | 'lanche';
  name: string;
  description?: string;
  calories?: number;
  macros?: {
    protein: number; // g
    carbs: number; // g
    fats: number; // g
  };
  foods: string[];
}

export interface NutritionPlan {
  id: string;
  userId: string;
  name: string;
  dietType: DietType;
  dailyCalories: number;
  macroTargets: {
    protein: number; // %
    carbs: number; // %
    fats: number; // %
  };
  meals: {
    type: Meal['type'];
    suggestions: string[];
  }[];
  restrictions: string[];
  createdAt: string;
}

export interface CoachingMessage {
  id: string;
  userId: string;
  type: 'motivacional' | 'lembrete' | 'recomendacao' | 'alerta';
  title: string;
  message: string;
  date: string;
  read: boolean;
  actionRequired?: boolean;
}

export interface Reminder {
  id: string;
  userId: string;
  type: 'treino' | 'refeicao' | 'agua' | 'metricas' | 'descanso';
  title: string;
  description: string;
  time: string; // HH:mm
  days: number[]; // 0-6 (domingo-sabado)
  active: boolean;
}

export interface AdditionalService {
  id: string;
  name: string;
  type: 'seguro' | 'assinatura' | 'consultoria';
  description: string;
  price: number;
  currency: string;
  benefits: string[];
  link?: string;
}
