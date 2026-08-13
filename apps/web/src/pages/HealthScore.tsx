import { useEffect, useState } from 'react';
import type { HealthDimension, HealthScore } from '@startup-os/shared';
import { api } from '@/lib/utils';
import { useStartup } from '@/lib/startup';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { RefreshCw } from 'lucide-react';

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

  async function load(): Promise<void> {
    if (!current) return;
    setLoading(true);
    setError('');
    try {
      setResult(await api<HealthScore>(`/startups/${current.id}/health`));
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void load();
  }, [current?.id]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Startup Health Score</h1>
          <p className="text-sm text-muted-foreground">
            Continuous analysis of every part of your startup.
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={load} disabled={loading}>
          <RefreshCw className={loading ? 'h-4 w-4 animate-spin' : 'h-4 w-4'} />
          Refresh
        </Button>
      </div>

      {error ? <p className="text-sm text-destructive">{error}</p> : null}

      {result ? (
        <>
          <div className="grid gap-4 lg:grid-cols-3">
            <Card className="lg:col-span-1">
              <CardHeader>
                <CardTitle className="text-sm text-muted-foreground">Overall</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-5xl font-semibold">{result.overall}/100</div>
              </CardContent>
            </Card>
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle className="text-sm">Dimensions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {order.map((dim) => (
                  <div key={dim} className="flex items-center gap-3">
                    <span className="w-28 text-sm capitalize">{dim}</span>
                    <Progress value={result.dimensions[dim]} className="flex-1" />
                    <span className="w-10 text-right text-sm tabular-nums">
                      {result.dimensions[dim]}
                    </span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          <Card className="border-primary/40">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-sm">
                Next best action
                <Badge variant="secondary">AI Advisor</Badge>
              </CardTitle>
              <CardDescription>One thing to focus on this week.</CardDescription>
            </CardHeader>
            <CardContent className="text-sm">{result.nextBestAction}</CardContent>
          </Card>
        </>
      ) : null}
    </div>
  );
}
