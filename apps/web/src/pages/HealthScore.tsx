import { useEffect, useState } from 'react';
import {
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
} from 'recharts';
import type { HealthDimension, HealthScore } from '@startup-os/shared';
import { api } from '@/lib/utils';
import { useStartup } from '@/lib/startup';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { BrainCircuit, CheckCircle2, RefreshCw, Zap } from 'lucide-react';
import { useToast } from '@/components/ui/toast';

const order: HealthDimension[] = [
  'problem',
  'market',
  'product',
  'competition',
  'revenue',
  'team',
  'finance',
];

export function HealthScore() {
  const { current } = useStartup();
  const [result, setResult] = useState<HealthScore | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { toast } = useToast();

  async function load(): Promise<void> {
    if (!current) return;
    setLoading(true);
    setError('');
    try {
      const res = await api<HealthScore>(`/startups/${current.id}/health`);
      setResult(res);
      toast({
        title: 'Health Score Computed',
        description: `Overall score: ${res.overall}/100`,
        type: 'success',
      });
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      setError(msg);
      toast({ title: 'Error computing health', description: msg, type: 'error' });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void load();
  }, [current?.id]);

  const radarData = result
    ? order.map((dim) => ({
        dimension: dim.toUpperCase(),
        score: result.dimensions[dim],
        fullMark: 100,
      }))
    : [];

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
              Startup Health Score
            </h1>
            <Badge variant="outline" className="border-violet-500/40 bg-violet-500/10 text-violet-300 text-xs">
              <BrainCircuit className="h-3 w-3 mr-1" />
              Intelligence Engine
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            Real-time multi-dimensional vector evaluation of your startup model.
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={load}
          disabled={loading}
          className="border-border/60 hover:bg-violet-500/10 hover:text-violet-300 transition-colors text-xs"
        >
          <RefreshCw className={loading ? 'h-3.5 w-3.5 mr-2 animate-spin' : 'h-3.5 w-3.5 mr-2'} />
          Re-analyze
        </Button>
      </div>

      {error ? (
        <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-3 text-xs text-destructive">
          {error}
        </div>
      ) : null}

      {result ? (
        <>
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Overall Score Gauge Card */}
            <Card className="glass-card lg:col-span-4 flex flex-col items-center justify-center p-6 text-center">
              <CardHeader className="p-0 mb-4">
                <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Overall Health Score
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0 flex flex-col items-center">
                <div className="relative flex h-40 w-40 items-center justify-center">
                  <svg className="h-full w-full transform -rotate-90" viewBox="0 0 100 100">
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      className="stroke-muted/40"
                      strokeWidth="8"
                      fill="transparent"
                    />
                    <circle
                      cx="50"
                      cy="50"
                      r="40"
                      className="stroke-violet-500 transition-all duration-1000 ease-out"
                      strokeWidth="8"
                      strokeDasharray={251.2}
                      strokeDashoffset={251.2 - (251.2 * result.overall) / 100}
                      strokeLinecap="round"
                      fill="transparent"
                    />
                  </svg>
                  <div className="absolute flex flex-col items-center">
                    <span className="text-4xl font-extrabold text-foreground">{result.overall}</span>
                    <span className="text-[10px] uppercase font-bold text-muted-foreground">/ 100</span>
                  </div>
                </div>

                <Badge
                  variant="outline"
                  className={`mt-4 px-3 py-1 text-xs font-semibold ${
                    result.overall >= 70
                      ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                      : result.overall >= 40
                        ? 'border-amber-500/40 bg-amber-500/10 text-amber-300'
                        : 'border-rose-500/40 bg-rose-500/10 text-rose-300'
                  }`}
                >
                  {result.overall >= 70 ? '🟢 Strong Model' : result.overall >= 40 ? '🟡 Needs Validation' : '🔴 High Risk'}
                </Badge>
              </CardContent>
            </Card>

            {/* Radar Chart Card */}
            <Card className="glass-card lg:col-span-8 p-4">
              <CardHeader className="pb-2">
                <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  7-Dimension Vector Analysis
                </CardTitle>
              </CardHeader>
              <CardContent className="h-64 p-0">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart cx="50%" cy="50%" outerRadius="75%" data={radarData}>
                    <PolarGrid stroke="rgba(255,255,255,0.1)" />
                    <PolarAngleAxis dataKey="dimension" stroke="#94a3b8" fontSize={10} />
                    <Radar
                      name="Score"
                      dataKey="score"
                      stroke="#8b5cf6"
                      fill="#8b5cf6"
                      fillOpacity={0.4}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Dimension Breakdown */}
          <Card className="glass-card">
            <CardHeader className="pb-3 border-b border-border/40">
              <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Dimension Breakdown
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-4 grid gap-4 md:grid-cols-2">
              {order.map((dim) => {
                const val = result.dimensions[dim];
                return (
                  <div key={dim} className="space-y-1.5 p-3 rounded-lg bg-background/30 border border-border/30">
                    <div className="flex justify-between text-xs">
                      <span className="font-semibold capitalize text-foreground">{dim}</span>
                      <span className="tabular-nums font-mono text-muted-foreground">{val}/100</span>
                    </div>
                    <Progress value={val} className="h-1.5" />
                  </div>
                );
              })}
            </CardContent>
          </Card>

          {/* Next Best Action Banner */}
          <Card className="glass-card border-violet-500/40 bg-gradient-to-r from-violet-950/40 via-indigo-950/40 to-background">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-sm font-bold text-violet-300">
                <Zap className="h-4 w-4 text-amber-400 fill-amber-400" />
                Next Best Action
                <Badge variant="secondary" className="bg-violet-500/20 text-violet-300 border-violet-500/30 text-[10px]">
                  AI Recommendation
                </Badge>
              </CardTitle>
              <CardDescription className="text-xs text-muted-foreground">
                Single highest leverage milestone to execute next.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm font-medium text-foreground bg-background/50 p-4 rounded-xl border border-violet-500/30 leading-relaxed">
                "{result.nextBestAction}"
              </p>
            </CardContent>
          </Card>
        </>
      ) : null}
    </div>
  );
}

