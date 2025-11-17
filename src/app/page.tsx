'use client';

import { useEffect, useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import ProfileForm from '@/components/custom/profile-form';
import MetricsTracker from '@/components/custom/metrics-tracker';
import { initializeSampleData, getUserProfile, getUnreadCoachingMessages } from '@/lib/storage';
import { User, Activity, Utensils, Dumbbell, MessageCircle, Bell, Sparkles } from 'lucide-react';

export default function Home() {
  const [unreadMessages, setUnreadMessages] = useState(0);
  const [userName, setUserName] = useState('');
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');

  useEffect(() => {
    // Inicializar dados de exemplo na primeira vez
    initializeSampleData();
    
    // Carregar dados do utilizador
    const profile = getUserProfile();
    if (profile) {
      setUserName(profile.name || 'Utilizador');
      // Se o perfil existe mas não tem nome, mostrar onboarding
      if (!profile.name || profile.name === '') {
        setShowOnboarding(true);
        setActiveTab('profile');
      }
    } else {
      // Novo utilizador - mostrar onboarding
      setShowOnboarding(true);
      setActiveTab('profile');
    }

    // Carregar mensagens não lidas
    const messages = getUnreadCoachingMessages();
    setUnreadMessages(messages.length);
  }, []);

  const handleProfileComplete = () => {
    setShowOnboarding(false);
    const profile = getUserProfile();
    if (profile) {
      setUserName(profile.name || 'Utilizador');
    }
    setActiveTab('dashboard');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <header className="border-b bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                FitCoach Pro
              </h1>
              <p className="text-sm text-muted-foreground">
                {userName ? `Bem-vindo, ${userName}` : 'Seu assistente pessoal de fitness e nutrição'}
              </p>
            </div>
            <div className="flex items-center gap-2">
              {unreadMessages > 0 && (
                <Badge variant="destructive" className="gap-1">
                  <Bell className="w-3 h-3" />
                  {unreadMessages}
                </Badge>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Onboarding Banner */}
      {showOnboarding && (
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
          <div className="container mx-auto px-4 py-6">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div className="flex items-center gap-3">
                <Sparkles className="w-8 h-8" />
                <div>
                  <h2 className="text-xl font-bold">Bem-vindo ao FitCoach Pro!</h2>
                  <p className="text-sm text-blue-100">
                    Complete seu perfil para começar sua jornada de transformação
                  </p>
                </div>
              </div>
              <Button 
                variant="secondary" 
                onClick={() => setActiveTab('profile')}
                className="bg-white text-blue-600 hover:bg-blue-50"
              >
                Começar Agora
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-5 h-auto gap-2">
            <TabsTrigger value="dashboard" className="gap-2">
              <Activity className="w-4 h-4" />
              <span className="hidden sm:inline">Dashboard</span>
            </TabsTrigger>
            <TabsTrigger value="profile" className="gap-2">
              <User className="w-4 h-4" />
              <span className="hidden sm:inline">Perfil</span>
            </TabsTrigger>
            <TabsTrigger value="metrics" className="gap-2">
              <Activity className="w-4 h-4" />
              <span className="hidden sm:inline">Métricas</span>
            </TabsTrigger>
            <TabsTrigger value="training" className="gap-2">
              <Dumbbell className="w-4 h-4" />
              <span className="hidden sm:inline">Treino</span>
            </TabsTrigger>
            <TabsTrigger value="nutrition" className="gap-2">
              <Utensils className="w-4 h-4" />
              <span className="hidden sm:inline">Nutrição</span>
            </TabsTrigger>
          </TabsList>

          {/* Dashboard */}
          <TabsContent value="dashboard" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="md:col-span-2">
                <CardHeader>
                  <CardTitle>Visão Geral</CardTitle>
                  <CardDescription>Resumo da sua jornada fitness</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-500/10 to-blue-600/10 rounded-lg border border-blue-200 dark:border-blue-800">
                      <div>
                        <p className="text-sm text-muted-foreground">Próximo Treino</p>
                        <p className="text-lg font-semibold">Treino de Força - Membros Superiores</p>
                      </div>
                      <Dumbbell className="w-8 h-8 text-blue-600" />
                    </div>
                    <div className="flex items-center justify-between p-4 bg-gradient-to-r from-green-500/10 to-green-600/10 rounded-lg border border-green-200 dark:border-green-800">
                      <div>
                        <p className="text-sm text-muted-foreground">Plano Nutricional</p>
                        <p className="text-lg font-semibold">Dieta Flexível - 2000 kcal/dia</p>
                      </div>
                      <Utensils className="w-8 h-8 text-green-600" />
                    </div>
                    <div className="flex items-center justify-between p-4 bg-gradient-to-r from-purple-500/10 to-purple-600/10 rounded-lg border border-purple-200 dark:border-purple-800">
                      <div>
                        <p className="text-sm text-muted-foreground">Mensagens do Coach</p>
                        <p className="text-lg font-semibold">
                          {unreadMessages > 0 ? `${unreadMessages} novas mensagens` : 'Nenhuma mensagem nova'}
                        </p>
                      </div>
                      <MessageCircle className="w-8 h-8 text-purple-600" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Objetivos</CardTitle>
                  <CardDescription>Progresso semanal</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Treinos</span>
                      <span className="text-sm text-muted-foreground">3/4</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div className="bg-blue-600 h-2 rounded-full" style={{ width: '75%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Refeições</span>
                      <span className="text-sm text-muted-foreground">18/21</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div className="bg-green-600 h-2 rounded-full" style={{ width: '85%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Água</span>
                      <span className="text-sm text-muted-foreground">1.8/2.5L</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <div className="bg-cyan-600 h-2 rounded-full" style={{ width: '72%' }}></div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Dicas do Dia</CardTitle>
                <CardDescription>Recomendações personalizadas</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-blue-50 dark:bg-blue-950/30 rounded-lg border border-blue-200 dark:border-blue-800">
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <Dumbbell className="w-4 h-4" />
                      Treino
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Hoje é dia de treino de força! Foque em exercícios compostos para maximizar resultados.
                    </p>
                  </div>
                  <div className="p-4 bg-green-50 dark:bg-green-950/30 rounded-lg border border-green-200 dark:border-green-800">
                    <h4 className="font-semibold mb-2 flex items-center gap-2">
                      <Utensils className="w-4 h-4" />
                      Nutrição
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Não se esqueça de incluir proteína em todas as refeições para melhor recuperação muscular.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Perfil */}
          <TabsContent value="profile">
            <ProfileForm onComplete={handleProfileComplete} />
          </TabsContent>

          {/* Métricas */}
          <TabsContent value="metrics">
            <MetricsTracker />
          </TabsContent>

          {/* Treino */}
          <TabsContent value="training">
            <Card>
              <CardHeader>
                <CardTitle>Planos de Treino</CardTitle>
                <CardDescription>Em desenvolvimento - Módulo 2</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <Dumbbell className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                  <p className="text-muted-foreground">
                    Funcionalidade de planos de treino personalizados será implementada no próximo módulo
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Nutrição */}
          <TabsContent value="nutrition">
            <Card>
              <CardHeader>
                <CardTitle>Planos Nutricionais</CardTitle>
                <CardDescription>Em desenvolvimento - Módulo 3</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <Utensils className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                  <p className="text-muted-foreground">
                    Funcionalidade de nutrição e registo de refeições será implementada no próximo módulo
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="border-t bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm mt-12">
        <div className="container mx-auto px-4 py-6 text-center text-sm text-muted-foreground">
          <p>FitCoach Pro - Seu assistente pessoal de fitness, nutrição e coaching</p>
        </div>
      </footer>
    </div>
  );
}
