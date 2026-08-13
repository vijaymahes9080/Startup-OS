import { useState } from 'react';
import type { IdeaValidationResult } from '@startup-os/shared';
import { api } from '@/lib/utils';
import { useStartup } from '@/lib/startup';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { StatCard } from '@/components/ui/stat-card';
import { useToast } from '@/components/ui/toast';
import { AlertTriangle, CheckSquare, Compass, Lightbulb, Sparkles } from 'lucide-react';

function Section({ title, items, icon: Icon }: { title: string; items: string[]; icon?: any }) {
  return (
    <Card className="glass-card">
      <CardHeader className="pb-3 border-b border-border/40">
        <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
          {Icon ? <Icon className="h-4 w-4 text-violet-400" /> : null}
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-4">
        <ul className="space-y-2 text-xs">
          {items.map((item) => (
            <li key={item} className="flex items-start gap-2 text-muted-foreground leading-relaxed">
              <span className="h-1.5 w-1.5 rounded-full bg-violet-400 mt-1.5 shrink-0" />
              <span>{item}</span>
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
  const { toast } = useToast();

  async function validate(): Promise<void> {
    if (!current) return;
    setLoading(true);
    setError('');
    try {
      const res = await api<IdeaValidationResult>(`/startups/${current.id}/idea`, {
        method: 'PUT',
        body: { idea },
      });
      setResult(res);
      toast({
        title: 'Idea Validated!',
        description: `Overall Idea Score: ${res.ideaScore}/100`,
        type: 'success',
      });
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      setError(msg);
      toast({ title: 'Validation Failed', description: msg, type: 'error' });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
            Idea Validator
          </h1>
          <Badge variant="outline" className="border-violet-500/40 bg-violet-500/10 text-violet-300 text-xs">
            <Compass className="h-3 w-3 mr-1" />
            AI Scorer
          </Badge>
        </div>
        <p className="text-xs text-muted-foreground">
          Describe your startup vision. The AI Agent scores feasibility, uniqueness, and missing evidence.
        </p>
      </div>

      <Card className="glass-card">
        <CardHeader className="pb-3 border-b border-border/40">
          <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
            <Lightbulb className="h-4 w-4 text-amber-400" />
            Startup Concept Pitch
          </CardTitle>
          <CardDescription className="text-xs text-muted-foreground">
            Provide a clear description of the problem you solve and for whom.
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-4 space-y-4">
          <Textarea
            placeholder="e.g. An AI-powered workspace for founders that generates market analysis, financial forecasts, and pitch decks..."
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            className="min-h-28 bg-background/50 border-border/60 text-xs leading-relaxed focus:border-violet-500"
          />
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-muted-foreground font-mono">
              {idea.trim().split(/\s+/).filter(Boolean).length} words
            </span>
            <Button
              onClick={validate}
              disabled={loading || !idea.trim()}
              className="bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-md shadow-violet-500/20 hover:from-violet-500 hover:to-indigo-500 text-xs px-5"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <Sparkles className="h-3.5 w-3.5 animate-spin" />
                  Analyzing Concept...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Sparkles className="h-3.5 w-3.5" />
                  Validate Idea
                </span>
              )}
            </Button>
          </div>
          {error ? <p className="text-xs text-destructive">{error}</p> : null}
        </CardContent>
      </Card>

      {result ? (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard
              title="Idea Score"
              value={result.ideaScore}
              suffix="/100"
              subtitle="Composite index"
              icon={Sparkles}
            />
            <StatCard
              title="Uniqueness Score"
              value={result.uniquenessScore}
              suffix="/100"
              subtitle="Market differentiation"
              icon={Compass}
            />
            <StatCard
              title="Feasibility Score"
              value={result.feasibilityScore}
              suffix="/100"
              subtitle="Technical execution"
              icon={CheckSquare}
            />
            <StatCard
              title="Business Potential"
              value={result.businessPotential}
              suffix="/100"
              subtitle="Monetization upside"
              icon={Lightbulb}
            />
          </div>

          <Card className="glass-card border-rose-500/30 bg-rose-950/20">
            <CardHeader className="pb-3 border-b border-rose-500/20">
              <CardTitle className="text-xs font-semibold uppercase tracking-wider text-rose-300 flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-rose-400" />
                Missing Validation Evidence
              </CardTitle>
              <CardDescription className="text-xs text-rose-200/70">
                Critical assumptions that require customer interviews or prototyping.
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-4">
              <div className="flex flex-wrap gap-2">
                {result.missingEvidence.map((item) => (
                  <Badge key={item} variant="outline" className="border-rose-500/40 bg-rose-500/10 text-rose-300 text-xs py-1 px-2.5">
                    ⚠️ {item}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2">
            <Section title="Problem Definition" items={[result.problem]} />
            <Section title="Market Size Estimate" items={[result.marketSizeEstimate]} />
            <Section title="Target Customers" items={result.targetCustomers} />
            <Section title="Customer Pain Points" items={result.painPoints} />
            <Section title="Existing Alternatives" items={result.existingSolutions} />
            <Section title="Key Risks" items={result.risks} />
            <Section title="Validation Experiments" items={result.validationExperiments} icon={CheckSquare} />
          </div>
        </>
      ) : null}
    </div>
  );
}

