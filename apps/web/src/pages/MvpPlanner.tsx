import { useState } from 'react';
import type { MvpPlan } from '@startup-os/shared';
import { api } from '@/lib/utils';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-1 text-sm">
          {items.map((item) => (
            <li key={item} className="list-disc list-inside text-muted-foreground">
              {item}
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

export function MvpPlanner() {
  const [idea, setIdea] = useState('');
  const [result, setResult] = useState<MvpPlan | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function plan(): Promise<void> {
    setLoading(true);
    setError('');
    try {
      setResult(await api<MvpPlan>('/mvp/plan', { body: { idea } }));
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">MVP Planner</h1>
        <p className="text-sm text-muted-foreground">
          Must-have features first. No over-scoped roadmaps.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Startup idea</CardTitle>
          <CardDescription>e.g. "AI resume platform"</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea
            placeholder="Describe the idea to plan…"
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
          />
          <div className="flex items-center gap-4">
            <Button onClick={plan} disabled={loading || !idea.trim()}>
              {loading ? 'Planning…' : 'Plan MVP'}
            </Button>
            {error ? <span className="text-sm text-destructive">{error}</span> : null}
          </div>
        </CardContent>
      </Card>

      {result ? (
        <>
          <Card className="border-primary/40">
            <CardHeader>
              <CardTitle className="text-sm">Core problem</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">{result.coreProblem}</CardContent>
          </Card>
          <div className="grid gap-4 md:grid-cols-3">
            <List title="MVP (must have)" items={result.mvp} />
            <List title="V1 (later)" items={result.v1} />
            <List title="V2 (future)" items={result.v2} />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <List title="Roadmap" items={result.roadmap} />
            <List title="Tech stack" items={result.techStack} />
            <List title="Database schema" items={result.databaseSchema} />
            <List title="API requirements" items={result.apiRequirements} />
            <List title="User stories" items={result.userStories} />
            <List title="Development tasks" items={result.devTasks} />
          </div>
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Estimated effort</CardTitle>
            </CardHeader>
            <CardContent>
              <Badge variant="secondary">{result.estimatedEffort}</Badge>
            </CardContent>
          </Card>
        </>
      ) : null}
    </div>
  );
}
