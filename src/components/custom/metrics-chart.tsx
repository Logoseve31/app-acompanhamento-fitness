'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BodyMetrics } from '@/lib/types';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingDown, TrendingUp } from 'lucide-react';

interface MetricsChartProps {
  metrics: BodyMetrics[];
}

export default function MetricsChart({ metrics }: MetricsChartProps) {
  const [period, setPeriod] = useState<'week' | 'month'>('week');

  // Filtrar métricas por período
  const getFilteredMetrics = () => {
    const now = new Date();
    const daysToSubtract = period === 'week' ? 7 : 30;
    const startDate = new Date(now.setDate(now.getDate() - daysToSubtract));
    
    return metrics
      .filter(m => new Date(m.date) >= startDate)
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  };

  const filteredMetrics = getFilteredMetrics();

  // Preparar dados para gráfico de peso
  const weightData = filteredMetrics.map(m => ({
    date: new Date(m.date).toLocaleDateString('pt-PT', { day: '2-digit', month: '2-digit' }),
    peso: m.weight,
    gordura: m.bodyFatPercentage || null,
  }));

  // Preparar dados para gráfico de perímetros
  const measurementsData = filteredMetrics.map(m => ({
    date: new Date(m.date).toLocaleDateString('pt-PT', { day: '2-digit', month: '2-digit' }),
    bracos: m.measurements?.arms || null,
    cintura: m.measurements?.waist || null,
    abdomen: m.measurements?.abdomen || null,
    gluteos: m.measurements?.hips || null,
    pernas: m.measurements?.thighs || null,
  }));

  // Calcular tendência
  const calculateTrend = (data: number[]) => {
    if (data.length < 2) return 0;
    const first = data[0];
    const last = data[data.length - 1];
    return ((last - first) / first) * 100;
  };

  const weightTrend = calculateTrend(filteredMetrics.map(m => m.weight));
  const bodyFatTrend = calculateTrend(
    filteredMetrics.filter(m => m.bodyFatPercentage).map(m => m.bodyFatPercentage!)
  );

  return (
    <div className="space-y-4">
      {/* Resumo de Tendências */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Tendência de Peso</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              {weightTrend < 0 ? (
                <TrendingDown className="w-5 h-5 text-green-500" />
              ) : (
                <TrendingUp className="w-5 h-5 text-orange-500" />
              )}
              <span className={`text-2xl font-bold ${weightTrend < 0 ? 'text-green-500' : 'text-orange-500'}`}>
                {Math.abs(weightTrend).toFixed(1)}%
              </span>
              <span className="text-sm text-muted-foreground">
                {period === 'week' ? 'última semana' : 'último mês'}
              </span>
            </div>
          </CardContent>
        </Card>

        {bodyFatTrend !== 0 && (
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium">Tendência de Gordura</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                {bodyFatTrend < 0 ? (
                  <TrendingDown className="w-5 h-5 text-green-500" />
                ) : (
                  <TrendingUp className="w-5 h-5 text-orange-500" />
                )}
                <span className={`text-2xl font-bold ${bodyFatTrend < 0 ? 'text-green-500' : 'text-orange-500'}`}>
                  {Math.abs(bodyFatTrend).toFixed(1)}%
                </span>
                <span className="text-sm text-muted-foreground">
                  {period === 'week' ? 'última semana' : 'último mês'}
                </span>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Gráficos */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Evolução das Métricas</CardTitle>
              <CardDescription>Acompanhe o seu progresso ao longo do tempo</CardDescription>
            </div>
            <Tabs value={period} onValueChange={(v) => setPeriod(v as 'week' | 'month')}>
              <TabsList>
                <TabsTrigger value="week">Semanal</TabsTrigger>
                <TabsTrigger value="month">Mensal</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="weight" className="space-y-4">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="weight">Peso & Gordura</TabsTrigger>
              <TabsTrigger value="measurements">Perímetros</TabsTrigger>
            </TabsList>

            <TabsContent value="weight" className="space-y-4">
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={weightData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis yAxisId="left" />
                  <YAxis yAxisId="right" orientation="right" />
                  <Tooltip />
                  <Legend />
                  <Line
                    yAxisId="left"
                    type="monotone"
                    dataKey="peso"
                    stroke="#3b82f6"
                    strokeWidth={2}
                    name="Peso (kg)"
                    dot={{ r: 4 }}
                  />
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="gordura"
                    stroke="#f59e0b"
                    strokeWidth={2}
                    name="Gordura (%)"
                    dot={{ r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </TabsContent>

            <TabsContent value="measurements" className="space-y-4">
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={measurementsData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="bracos"
                    stroke="#8b5cf6"
                    strokeWidth={2}
                    name="Braços (cm)"
                    dot={{ r: 3 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="cintura"
                    stroke="#3b82f6"
                    strokeWidth={2}
                    name="Cintura (cm)"
                    dot={{ r: 3 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="abdomen"
                    stroke="#f59e0b"
                    strokeWidth={2}
                    name="Abdómen (cm)"
                    dot={{ r: 3 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="gluteos"
                    stroke="#ec4899"
                    strokeWidth={2}
                    name="Glúteos (cm)"
                    dot={{ r: 3 }}
                  />
                  <Line
                    type="monotone"
                    dataKey="pernas"
                    stroke="#10b981"
                    strokeWidth={2}
                    name="Pernas (cm)"
                    dot={{ r: 3 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
