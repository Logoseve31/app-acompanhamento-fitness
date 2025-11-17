'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { BodyMetrics } from '@/lib/types';
import { saveBodyMetric, getBodyMetrics } from '@/lib/storage';
import { Scale, Ruler, Calendar, Plus } from 'lucide-react';
import { toast } from 'sonner';
import MetricsChart from './metrics-chart';

export default function MetricsTracker() {
  const [metrics, setMetrics] = useState<BodyMetrics[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [newMetric, setNewMetric] = useState<Partial<BodyMetrics>>({
    date: new Date().toISOString().split('T')[0],
    weight: 0,
    bodyFatPercentage: 0,
    measurements: {
      arms: 0,
      waist: 0,
      abdomen: 0,
      hips: 0,
      thighs: 0,
    },
    notes: '',
  });

  useEffect(() => {
    loadMetrics();
  }, []);

  const loadMetrics = () => {
    const savedMetrics = getBodyMetrics();
    setMetrics(savedMetrics.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
  };

  const handleSave = () => {
    if (!newMetric.weight || newMetric.weight <= 0) {
      toast.error('Insira um peso válido');
      return;
    }

    const metric: BodyMetrics = {
      id: Date.now().toString(),
      userId: '1',
      date: newMetric.date || new Date().toISOString().split('T')[0],
      weight: newMetric.weight,
      bodyFatPercentage: newMetric.bodyFatPercentage,
      measurements: newMetric.measurements || {},
      notes: newMetric.notes,
    };

    saveBodyMetric(metric);
    loadMetrics();
    setShowForm(false);
    setNewMetric({
      date: new Date().toISOString().split('T')[0],
      weight: 0,
      bodyFatPercentage: 0,
      measurements: {
        arms: 0,
        waist: 0,
        abdomen: 0,
        hips: 0,
        thighs: 0,
      },
      notes: '',
    });
    toast.success('Métricas guardadas com sucesso!');
  };

  const latestMetric = metrics[0];

  return (
    <div className="space-y-6">
      {/* Resumo Atual */}
      {latestMetric && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Scale className="w-4 h-4" />
                Peso Atual
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{latestMetric.weight} kg</div>
              <p className="text-xs text-muted-foreground mt-1">
                Última medição: {new Date(latestMetric.date).toLocaleDateString('pt-PT')}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Ruler className="w-4 h-4" />
                Massa Gorda
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {latestMetric.bodyFatPercentage ? `${latestMetric.bodyFatPercentage}%` : 'N/A'}
              </div>
              <p className="text-xs text-muted-foreground mt-1">Percentagem corporal</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Perímetro Cintura
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {latestMetric.measurements?.waist ? `${latestMetric.measurements.waist} cm` : 'N/A'}
              </div>
              <p className="text-xs text-muted-foreground mt-1">Medição atual</p>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Gráficos de Evolução */}
      {metrics.length > 0 && <MetricsChart metrics={metrics} />}

      {/* Botão Adicionar */}
      {!showForm && (
        <Button onClick={() => setShowForm(true)} className="w-full md:w-auto">
          <Plus className="w-4 h-4 mr-2" />
          Adicionar Nova Medição
        </Button>
      )}

      {/* Formulário de Nova Medição */}
      {showForm && (
        <Card>
          <CardHeader>
            <CardTitle>Nova Medição</CardTitle>
            <CardDescription>Registe as suas métricas corporais</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="date">Data</Label>
                <Input
                  id="date"
                  type="date"
                  value={newMetric.date}
                  onChange={(e) => setNewMetric({ ...newMetric, date: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="weight">Peso (kg) *</Label>
                <Input
                  id="weight"
                  type="number"
                  step="0.1"
                  value={newMetric.weight || ''}
                  onChange={(e) => setNewMetric({ ...newMetric, weight: parseFloat(e.target.value) })}
                  placeholder="75.5"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="bodyFat">Massa Gorda (%)</Label>
                <Input
                  id="bodyFat"
                  type="number"
                  step="0.1"
                  value={newMetric.bodyFatPercentage || ''}
                  onChange={(e) => setNewMetric({ ...newMetric, bodyFatPercentage: parseFloat(e.target.value) })}
                  placeholder="20.5"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-base font-semibold">Perímetros (cm)</Label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="arms">Braços</Label>
                  <Input
                    id="arms"
                    type="number"
                    step="0.1"
                    value={newMetric.measurements?.arms || ''}
                    onChange={(e) => setNewMetric({
                      ...newMetric,
                      measurements: { ...newMetric.measurements, arms: parseFloat(e.target.value) }
                    })}
                    placeholder="35"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="waist">Cintura</Label>
                  <Input
                    id="waist"
                    type="number"
                    step="0.1"
                    value={newMetric.measurements?.waist || ''}
                    onChange={(e) => setNewMetric({
                      ...newMetric,
                      measurements: { ...newMetric.measurements, waist: parseFloat(e.target.value) }
                    })}
                    placeholder="85"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="abdomen">Abdómen</Label>
                  <Input
                    id="abdomen"
                    type="number"
                    step="0.1"
                    value={newMetric.measurements?.abdomen || ''}
                    onChange={(e) => setNewMetric({
                      ...newMetric,
                      measurements: { ...newMetric.measurements, abdomen: parseFloat(e.target.value) }
                    })}
                    placeholder="90"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="hips">Glúteos</Label>
                  <Input
                    id="hips"
                    type="number"
                    step="0.1"
                    value={newMetric.measurements?.hips || ''}
                    onChange={(e) => setNewMetric({
                      ...newMetric,
                      measurements: { ...newMetric.measurements, hips: parseFloat(e.target.value) }
                    })}
                    placeholder="95"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="thighs">Pernas</Label>
                  <Input
                    id="thighs"
                    type="number"
                    step="0.1"
                    value={newMetric.measurements?.thighs || ''}
                    onChange={(e) => setNewMetric({
                      ...newMetric,
                      measurements: { ...newMetric.measurements, thighs: parseFloat(e.target.value) }
                    })}
                    placeholder="55"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">Notas (opcional)</Label>
              <Textarea
                id="notes"
                value={newMetric.notes || ''}
                onChange={(e) => setNewMetric({ ...newMetric, notes: e.target.value })}
                placeholder="Ex: Medição após treino, em jejum, etc."
                rows={3}
              />
            </div>

            <div className="flex gap-2 justify-end">
              <Button variant="outline" onClick={() => setShowForm(false)}>
                Cancelar
              </Button>
              <Button onClick={handleSave}>
                Guardar Medição
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Histórico de Medições */}
      {metrics.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Histórico de Medições</CardTitle>
            <CardDescription>Últimas {metrics.length} medições registadas</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {metrics.slice(0, 5).map((metric) => (
                <div key={metric.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <p className="font-medium">{new Date(metric.date).toLocaleDateString('pt-PT')}</p>
                    <p className="text-sm text-muted-foreground">
                      {metric.weight} kg
                      {metric.bodyFatPercentage && ` • ${metric.bodyFatPercentage}% gordura`}
                    </p>
                  </div>
                  <div className="text-right text-sm text-muted-foreground">
                    {metric.measurements?.waist && <p>Cintura: {metric.measurements.waist} cm</p>}
                    {metric.measurements?.abdomen && <p>Abdómen: {metric.measurements.abdomen} cm</p>}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {metrics.length === 0 && !showForm && (
        <Card>
          <CardContent className="py-12 text-center">
            <Scale className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-lg font-semibold mb-2">Nenhuma medição registada</h3>
            <p className="text-muted-foreground mb-4">
              Comece a acompanhar a sua evolução adicionando a primeira medição
            </p>
            <Button onClick={() => setShowForm(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Adicionar Primeira Medição
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
