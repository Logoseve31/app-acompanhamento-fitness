'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { UserProfile, MedicalCondition, DietaryRestriction, TrainingGoal, DietType, ActivityLevel } from '@/lib/types';
import { getUserProfile, saveUserProfile } from '@/lib/storage';
import { User, Heart, Target, Utensils, Activity, Plus, X, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';

const TRAINING_GOALS: { value: TrainingGoal; label: string }[] = [
  { value: 'perda-peso', label: 'Perda de Peso' },
  { value: 'ganho-massa', label: 'Ganho de Massa Muscular' },
  { value: 'definicao', label: 'Definição Muscular' },
  { value: 'resistencia', label: 'Resistência' },
  { value: 'forca', label: 'Força' },
  { value: 'flexibilidade', label: 'Flexibilidade' },
  { value: 'saude-geral', label: 'Saúde Geral' },
];

const DIET_TYPES: { value: DietType; label: string }[] = [
  { value: 'flexivel', label: 'Flexível' },
  { value: 'anti-inflamatoria', label: 'Anti-inflamatória' },
  { value: 'cetogenica', label: 'Cetogénica' },
  { value: 'plant-based', label: 'Plant-Based' },
  { value: 'mediterranea', label: 'Mediterrânea' },
  { value: 'paleo', label: 'Paleo' },
  { value: 'low-carb', label: 'Low-Carb' },
];

const ACTIVITY_LEVELS: { value: ActivityLevel; label: string }[] = [
  { value: 'sedentario', label: 'Sedentário' },
  { value: 'leve', label: 'Leve (1-2x/semana)' },
  { value: 'moderado', label: 'Moderado (3-4x/semana)' },
  { value: 'intenso', label: 'Intenso (5-6x/semana)' },
  { value: 'muito-intenso', label: 'Muito Intenso (diário)' },
];

interface ProfileFormProps {
  onComplete?: () => void;
}

export default function ProfileForm({ onComplete }: ProfileFormProps) {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [newCondition, setNewCondition] = useState('');
  const [newRestriction, setNewRestriction] = useState('');

  useEffect(() => {
    const savedProfile = getUserProfile();
    if (savedProfile) {
      setProfile(savedProfile);
      // Se não tem nome, está em modo de primeiro acesso
      if (!savedProfile.name || savedProfile.name === '') {
        setIsEditing(true);
      }
    } else {
      // Criar perfil inicial
      const initialProfile: UserProfile = {
        id: '1',
        name: '',
        email: '',
        age: 25,
        gender: 'masculino',
        height: 170,
        activityLevel: 'moderado',
        trainingGoals: [],
        dietType: 'flexivel',
        medicalConditions: [],
        dietaryRestrictions: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setProfile(initialProfile);
      setIsEditing(true);
    }
  }, []);

  const handleSave = () => {
    if (!profile) return;

    if (!profile.name || !profile.email) {
      toast.error('Preencha nome e email');
      return;
    }

    const updatedProfile = {
      ...profile,
      updatedAt: new Date().toISOString(),
    };

    saveUserProfile(updatedProfile);
    setProfile(updatedProfile);
    setIsEditing(false);
    toast.success('Perfil guardado com sucesso!');
    
    // Chamar callback se fornecido (para onboarding)
    if (onComplete) {
      onComplete();
    }
  };

  const toggleGoal = (goal: TrainingGoal) => {
    if (!profile) return;
    const goals = profile.trainingGoals.includes(goal)
      ? profile.trainingGoals.filter(g => g !== goal)
      : [...profile.trainingGoals, goal];
    setProfile({ ...profile, trainingGoals: goals });
  };

  const addMedicalCondition = () => {
    if (!profile || !newCondition.trim()) return;
    const condition: MedicalCondition = {
      id: Date.now().toString(),
      name: newCondition,
      isAutoimmune: false,
    };
    setProfile({
      ...profile,
      medicalConditions: [...profile.medicalConditions, condition],
    });
    setNewCondition('');
  };

  const removeMedicalCondition = (id: string) => {
    if (!profile) return;
    setProfile({
      ...profile,
      medicalConditions: profile.medicalConditions.filter(c => c.id !== id),
    });
  };

  const addDietaryRestriction = () => {
    if (!profile || !newRestriction.trim()) return;
    const restriction: DietaryRestriction = {
      id: Date.now().toString(),
      name: newRestriction,
      type: 'preferencia',
    };
    setProfile({
      ...profile,
      dietaryRestrictions: [...profile.dietaryRestrictions, restriction],
    });
    setNewRestriction('');
  };

  const removeDietaryRestriction = (id: string) => {
    if (!profile) return;
    setProfile({
      ...profile,
      dietaryRestrictions: profile.dietaryRestrictions.filter(r => r.id !== id),
    });
  };

  if (!profile) return null;

  const isFirstAccess = !profile.name || profile.name === '';

  return (
    <div className="space-y-6">
      {/* Banner de Primeiro Acesso */}
      {isFirstAccess && (
        <Card className="border-blue-200 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/30 dark:to-purple-950/30">
          <CardContent className="pt-6">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-blue-600 rounded-full">
                <User className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold mb-2">Complete seu Perfil</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Preencha as informações abaixo para receber recomendações personalizadas de treino e nutrição.
                  Quanto mais detalhes você fornecer, melhor será sua experiência!
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline" className="gap-1">
                    <CheckCircle className="w-3 h-3" />
                    Dados Pessoais
                  </Badge>
                  <Badge variant="outline" className="gap-1">
                    <CheckCircle className="w-3 h-3" />
                    Objetivos
                  </Badge>
                  <Badge variant="outline" className="gap-1">
                    <CheckCircle className="w-3 h-3" />
                    Preferências
                  </Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Dados Básicos */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <User className="w-5 h-5" />
            Dados Pessoais
          </CardTitle>
          <CardDescription>Informações básicas do seu perfil</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Nome Completo *</Label>
              <Input
                id="name"
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                disabled={!isEditing}
                placeholder="Seu nome"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email *</Label>
              <Input
                id="email"
                type="email"
                value={profile.email}
                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                disabled={!isEditing}
                placeholder="seu@email.com"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="age">Idade</Label>
              <Input
                id="age"
                type="number"
                value={profile.age}
                onChange={(e) => setProfile({ ...profile, age: parseInt(e.target.value) })}
                disabled={!isEditing}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="gender">Género</Label>
              <Select
                value={profile.gender}
                onValueChange={(value: any) => setProfile({ ...profile, gender: value })}
                disabled={!isEditing}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="masculino">Masculino</SelectItem>
                  <SelectItem value="feminino">Feminino</SelectItem>
                  <SelectItem value="outro">Outro</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="height">Altura (cm)</Label>
              <Input
                id="height"
                type="number"
                value={profile.height}
                onChange={(e) => setProfile({ ...profile, height: parseInt(e.target.value) })}
                disabled={!isEditing}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="activity">Nível de Atividade</Label>
              <Select
                value={profile.activityLevel}
                onValueChange={(value: ActivityLevel) => setProfile({ ...profile, activityLevel: value })}
                disabled={!isEditing}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {ACTIVITY_LEVELS.map(level => (
                    <SelectItem key={level.value} value={level.value}>
                      {level.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Objetivos de Treino */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="w-5 h-5" />
            Objetivos de Treino
          </CardTitle>
          <CardDescription>Selecione seus objetivos principais (pode escolher múltiplos)</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {TRAINING_GOALS.map(goal => (
              <Badge
                key={goal.value}
                variant={profile.trainingGoals.includes(goal.value) ? 'default' : 'outline'}
                className="cursor-pointer hover:scale-105 transition-transform"
                onClick={() => isEditing && toggleGoal(goal.value)}
              >
                {goal.label}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Tipo de Dieta */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Utensils className="w-5 h-5" />
            Preferência Alimentar
          </CardTitle>
          <CardDescription>Escolha o tipo de dieta que prefere seguir</CardDescription>
        </CardHeader>
        <CardContent>
          <Select
            value={profile.dietType}
            onValueChange={(value: DietType) => setProfile({ ...profile, dietType: value })}
            disabled={!isEditing}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {DIET_TYPES.map(diet => (
                <SelectItem key={diet.value} value={diet.value}>
                  {diet.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {/* Condições Médicas */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Heart className="w-5 h-5" />
            Condições Médicas
          </CardTitle>
          <CardDescription>Adicione condições médicas relevantes para treino personalizado (opcional)</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {isEditing && (
            <div className="flex gap-2">
              <Input
                value={newCondition}
                onChange={(e) => setNewCondition(e.target.value)}
                placeholder="Ex: Artrite reumatoide, Diabetes"
                onKeyPress={(e) => e.key === 'Enter' && addMedicalCondition()}
              />
              <Button onClick={addMedicalCondition} size="icon">
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          )}
          <div className="flex flex-wrap gap-2">
            {profile.medicalConditions.map(condition => (
              <Badge key={condition.id} variant="secondary" className="gap-2">
                {condition.name}
                {isEditing && (
                  <X
                    className="w-3 h-3 cursor-pointer hover:text-destructive"
                    onClick={() => removeMedicalCondition(condition.id)}
                  />
                )}
              </Badge>
            ))}
            {profile.medicalConditions.length === 0 && (
              <p className="text-sm text-muted-foreground">Nenhuma condição adicionada</p>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Restrições Alimentares */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="w-5 h-5" />
            Restrições Alimentares
          </CardTitle>
          <CardDescription>Alergias, intolerâncias ou preferências alimentares (opcional)</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {isEditing && (
            <div className="flex gap-2">
              <Input
                value={newRestriction}
                onChange={(e) => setNewRestriction(e.target.value)}
                placeholder="Ex: Lactose, Glúten, Frutos secos"
                onKeyPress={(e) => e.key === 'Enter' && addDietaryRestriction()}
              />
              <Button onClick={addDietaryRestriction} size="icon">
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          )}
          <div className="flex flex-wrap gap-2">
            {profile.dietaryRestrictions.map(restriction => (
              <Badge key={restriction.id} variant="secondary" className="gap-2">
                {restriction.name}
                {isEditing && (
                  <X
                    className="w-3 h-3 cursor-pointer hover:text-destructive"
                    onClick={() => removeDietaryRestriction(restriction.id)}
                  />
                )}
              </Badge>
            ))}
            {profile.dietaryRestrictions.length === 0 && (
              <p className="text-sm text-muted-foreground">Nenhuma restrição adicionada</p>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Botões de Ação */}
      <div className="flex gap-2 justify-end">
        {isEditing ? (
          <>
            {!isFirstAccess && (
              <Button variant="outline" onClick={() => setIsEditing(false)}>
                Cancelar
              </Button>
            )}
            <Button onClick={handleSave} className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
              {isFirstAccess ? 'Começar Jornada' : 'Guardar Perfil'}
            </Button>
          </>
        ) : (
          <Button onClick={() => setIsEditing(true)}>
            Editar Perfil
          </Button>
        )}
      </div>
    </div>
  );
}
