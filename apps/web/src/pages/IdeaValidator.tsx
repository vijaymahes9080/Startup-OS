import { useState } from 'react';
import type { IdeaValidationResult } from '@startup-os/shared';
import { api } from '@/lib/utils';
import { useStartup } from '@/lib/startup';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';

function Section({ title, items }: { title: string; items: string[] }) {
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

export function IdeaValidator() {
  const { current } = useStartup();
  const [idea, setIdea] = useState(current?.idea?.text ?? '');
  const [result, setResult] = useState<IdeaValidationResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function validate(): Promise<void> {
    if (!current) return;
    setLoading(true);
    setError('');
    try {
      setResult(await api<IdeaValidationResult>(`/startups/${current.id}/idea`, {
        method: 'PUT',
        body: { idea },
      }));
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Idea Validator</h1>
        <p className="text-sm text-muted-foreground">
          Describe your startup idea. The AI scores it and tells you what evidence is still missing.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Your idea</CardTitle>
          <CardDescription>e.g. "I want to build an AI platform for rural healthcare."</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea
            placeholder="Describe your idea..."
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
          />
          <div className="flex items-center gap-4">
            <Button onClick={validate} disabled={loading || !idea.trim()}>
              {loading ? 'Validating…' : 'Validate Idea'}
            </Button>
            {error ? <span className="text-sm text-destructive">{error}</span> : null}
          </div>
        </CardContent>
      </Card>

      {result ? (
        <>
          <div className="grid gap-4 md:grid-cols-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm text-muted-foreground">Idea Score</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-semibold">{result.ideaScore}/100</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm text-muted-foreground">Uniqueness</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-semibold">{result.uniquenessScore}</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm text-muted-foreground">Feasibility</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-semibold">{result.feasibilityScore}</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm text-muted-foreground">Business Potential</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-semibold">{result.businessPotential}</div>
              </CardContent>
            </Card>
          </div>

          <Card className="border-destructive/40">
            <CardHeader>
              <CardTitle className="text-sm">Evidence still missing</CardTitle>
              <CardDescription>This is what you should validate next.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              {result.missingEvidence.map((item) => (
                <Badge key={item} variant="outline">
                  {item}
                </Badge>
              ))}
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2">
            <Section title="Problem" items={[result.problem]} />
            <Section title="Market size estimate" items={[result.marketSizeEstimate]} />
            <Section title="Target customers" items={result.targetCustomers} />
            <Section title="Pain points" items={result.painPoints} />
            <Section title="Existing solutions" items={result.existingSolutions} />
            <Section title="Risks" items={result.risks} />
            <Section title="Validation experiments" items={result.validationExperiments} />
          </div>
        </>
      ) : null}
    </div>
  );
}
