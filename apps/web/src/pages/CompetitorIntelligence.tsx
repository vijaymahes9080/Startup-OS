import { useState } from 'react';
import type { CompetitorIntelligenceResult } from '@startup-os/shared';
import { api } from '@/lib/utils';
import { useStartup } from '@/lib/startup';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';

export function CompetitorIntelligence() {
  const { current } = useStartup();
  const [idea, setIdea] = useState(current?.idea?.text ?? '');
  const [result, setResult] = useState<CompetitorIntelligenceResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function analyze(): Promise<void> {
    if (!current) return;
    setLoading(true);
    setError('');
    try {
      setResult(
        await api<CompetitorIntelligenceResult>(`/startups/${current.id}/competitor/analyze`, {
          body: { idea },
        }),
      );
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Competitor Intelligence</h1>
        <p className="text-sm text-muted-foreground">
          Build a competitor matrix and find the market gap.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Market</CardTitle>
          <CardDescription>Enter your idea to analyze the competitive landscape.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea
            placeholder="Your startup idea..."
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
          />
          <div className="flex items-center gap-4">
            <Button onClick={analyze} disabled={loading || !idea.trim()}>
              {loading ? 'Analyzing…' : 'Analyze Market'}
            </Button>
            {error ? <span className="text-sm text-destructive">{error}</span> : null}
          </div>
        </CardContent>
      </Card>

      {result ? (
        <>
          <Card>
            <CardHeader>
              <CardTitle>Competitor matrix</CardTitle>
            </CardHeader>
            <CardContent className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b text-left text-muted-foreground">
                    <th className="pb-2 pr-4 font-medium">Competitor</th>
                    <th className="pb-2 pr-4 font-medium">Pricing</th>
                    <th className="pb-2 pr-4 font-medium">Features</th>
                    <th className="pb-2 pr-4 font-medium">Target</th>
                    <th className="pb-2 font-medium">Weakness</th>
                  </tr>
                </thead>
                <tbody>
                  {result.competitors.map((c) => (
                    <tr key={c.name} className="border-b last:border-0">
                      <td className="py-2 pr-4 font-medium">{c.name}</td>
                      <td className="py-2 pr-4">{'₹'.repeat(Math.max(1, Math.min(3, c.pricing)))}</td>
                      <td className="py-2 pr-4">{c.features}</td>
                      <td className="py-2 pr-4">{c.target}</td>
                      <td className="py-2 text-destructive">{c.weakness}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Gap detection</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <ul className="space-y-1 text-sm">
                {result.gaps.map((g) => (
                  <li key={g} className="list-disc list-inside text-muted-foreground">
                    {g}
                  </li>
                ))}
              </ul>
              <div>
                <Badge variant="secondary">Your opportunity</Badge>
                <p className="mt-2 text-sm">{result.opportunity}</p>
              </div>
            </CardContent>
          </Card>
        </>
      ) : null}
    </div>
  );
}
