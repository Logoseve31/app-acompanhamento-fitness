// Gestão de Local Storage para persistência de dados

import {
  UserProfile,
  BodyMetrics,
  WorkoutPlan,
  NutritionPlan,
  Meal,
  CoachingMessage,
  Reminder,
  Exercise,
} from './types';

const STORAGE_KEYS = {
  USER_PROFILE: 'fitness_user_profile',
  BODY_METRICS: 'fitness_body_metrics',
  WORKOUT_PLANS: 'fitness_workout_plans',
  NUTRITION_PLANS: 'fitness_nutrition_plans',
  MEALS: 'fitness_meals',
  COACHING_MESSAGES: 'fitness_coaching_messages',
  REMINDERS: 'fitness_reminders',
  EXERCISES: 'fitness_exercises',
} as const;

// Helper para verificar se está no browser
const isBrowser = typeof window !== 'undefined';

// User Profile
export const saveUserProfile = (profile: UserProfile): void => {
  if (!isBrowser) return;
  localStorage.setItem(STORAGE_KEYS.USER_PROFILE, JSON.stringify(profile));
};

export const getUserProfile = (): UserProfile | null => {
  if (!isBrowser) return null;
  const data = localStorage.getItem(STORAGE_KEYS.USER_PROFILE);
  return data ? JSON.parse(data) : null;
};

// Body Metrics
export const saveBodyMetric = (metric: BodyMetrics): void => {
  if (!isBrowser) return;
  const metrics = getBodyMetrics();
  const updated = [...metrics.filter(m => m.id !== metric.id), metric];
  localStorage.setItem(STORAGE_KEYS.BODY_METRICS, JSON.stringify(updated));
};

export const getBodyMetrics = (): BodyMetrics[] => {
  if (!isBrowser) return [];
  const data = localStorage.getItem(STORAGE_KEYS.BODY_METRICS);
  return data ? JSON.parse(data) : [];
};

export const getBodyMetricsByDateRange = (startDate: string, endDate: string): BodyMetrics[] => {
  const metrics = getBodyMetrics();
  return metrics.filter(m => m.date >= startDate && m.date <= endDate);
};

// Workout Plans
export const saveWorkoutPlan = (plan: WorkoutPlan): void => {
  if (!isBrowser) return;
  const plans = getWorkoutPlans();
  const updated = [...plans.filter(p => p.id !== plan.id), plan];
  localStorage.setItem(STORAGE_KEYS.WORKOUT_PLANS, JSON.stringify(updated));
};

export const getWorkoutPlans = (): WorkoutPlan[] => {
  if (!isBrowser) return [];
  const data = localStorage.getItem(STORAGE_KEYS.WORKOUT_PLANS);
  return data ? JSON.parse(data) : [];
};

export const getActiveWorkoutPlan = (): WorkoutPlan | null => {
  const plans = getWorkoutPlans();
  const today = new Date().toISOString().split('T')[0];
  return plans.find(p => p.startDate <= today && (!p.endDate || p.endDate >= today)) || null;
};

// Nutrition Plans
export const saveNutritionPlan = (plan: NutritionPlan): void => {
  if (!isBrowser) return;
  const plans = getNutritionPlans();
  const updated = [...plans.filter(p => p.id !== plan.id), plan];
  localStorage.setItem(STORAGE_KEYS.NUTRITION_PLANS, JSON.stringify(updated));
};

export const getNutritionPlans = (): NutritionPlan[] => {
  if (!isBrowser) return [];
  const data = localStorage.getItem(STORAGE_KEYS.NUTRITION_PLANS);
  return data ? JSON.parse(data) : [];
};

// Meals
export const saveMeal = (meal: Meal): void => {
  if (!isBrowser) return;
  const meals = getMeals();
  const updated = [...meals.filter(m => m.id !== meal.id), meal];
  localStorage.setItem(STORAGE_KEYS.MEALS, JSON.stringify(updated));
};

export const getMeals = (): Meal[] => {
  if (!isBrowser) return [];
  const data = localStorage.getItem(STORAGE_KEYS.MEALS);
  return data ? JSON.parse(data) : [];
};

export const getMealsByDate = (date: string): Meal[] => {
  const meals = getMeals();
  return meals.filter(m => m.date === date);
};

// Coaching Messages
export const saveCoachingMessage = (message: CoachingMessage): void => {
  if (!isBrowser) return;
  const messages = getCoachingMessages();
  const updated = [...messages.filter(m => m.id !== message.id), message];
  localStorage.setItem(STORAGE_KEYS.COACHING_MESSAGES, JSON.stringify(updated));
};

export const getCoachingMessages = (): CoachingMessage[] => {
  if (!isBrowser) return [];
  const data = localStorage.getItem(STORAGE_KEYS.COACHING_MESSAGES);
  return data ? JSON.parse(data) : [];
};

export const getUnreadCoachingMessages = (): CoachingMessage[] => {
  return getCoachingMessages().filter(m => !m.read);
};

export const markMessageAsRead = (messageId: string): void => {
  if (!isBrowser) return;
  const messages = getCoachingMessages();
  const updated = messages.map(m => 
    m.id === messageId ? { ...m, read: true } : m
  );
  localStorage.setItem(STORAGE_KEYS.COACHING_MESSAGES, JSON.stringify(updated));
};

// Reminders
export const saveReminder = (reminder: Reminder): void => {
  if (!isBrowser) return;
  const reminders = getReminders();
  const updated = [...reminders.filter(r => r.id !== reminder.id), reminder];
  localStorage.setItem(STORAGE_KEYS.REMINDERS, JSON.stringify(updated));
};

export const getReminders = (): Reminder[] => {
  if (!isBrowser) return [];
  const data = localStorage.getItem(STORAGE_KEYS.REMINDERS);
  return data ? JSON.parse(data) : [];
};

export const getActiveReminders = (): Reminder[] => {
  return getReminders().filter(r => r.active);
};

export const deleteReminder = (reminderId: string): void => {
  if (!isBrowser) return;
  const reminders = getReminders().filter(r => r.id !== reminderId);
  localStorage.setItem(STORAGE_KEYS.REMINDERS, JSON.stringify(reminders));
};

// Exercises
export const saveExercise = (exercise: Exercise): void => {
  if (!isBrowser) return;
  const exercises = getExercises();
  const updated = [...exercises.filter(e => e.id !== exercise.id), exercise];
  localStorage.setItem(STORAGE_KEYS.EXERCISES, JSON.stringify(updated));
};

export const getExercises = (): Exercise[] => {
  if (!isBrowser) return [];
  const data = localStorage.getItem(STORAGE_KEYS.EXERCISES);
  return data ? JSON.parse(data) : [];
};

// Inicializar dados de exemplo (primeira vez)
export const initializeSampleData = (): void => {
  if (!isBrowser) return;
  
  // Verificar se já tem dados
  if (getUserProfile()) return;

  // Criar perfil de exemplo
  const sampleProfile: UserProfile = {
    id: '1',
    name: 'Utilizador Demo',
    email: 'demo@fitness.com',
    age: 30,
    gender: 'masculino',
    height: 175,
    activityLevel: 'moderado',
    trainingGoals: ['perda-peso', 'definicao'],
    dietType: 'flexivel',
    medicalConditions: [],
    dietaryRestrictions: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  saveUserProfile(sampleProfile);

  // Criar algumas métricas de exemplo
  const today = new Date();
  for (let i = 0; i < 4; i++) {
    const date = new Date(today);
    date.setDate(date.getDate() - (i * 7));
    
    const metric: BodyMetrics = {
      id: `metric-${i}`,
      userId: '1',
      date: date.toISOString().split('T')[0],
      weight: 80 - (i * 0.5),
      bodyFatPercentage: 20 - (i * 0.3),
      measurements: {
        arms: 35,
        waist: 85 - (i * 0.5),
        abdomen: 90 - (i * 0.5),
        hips: 95,
        thighs: 55,
      },
    };
    
    saveBodyMetric(metric);
  }
};
