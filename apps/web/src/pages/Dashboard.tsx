import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BrainCircuit,
  Compass,
  Crosshair,
  LineChart,
  Rocket,
  Users,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { api } from '@/lib/utils';
import { useStartup } from '@/lib/startup';

interface Activity {
  id: string;
  action: string;
  detail: string | null;
  createdAt: string;
}

interface StartupDetail {
  id: string;
  name: string;
  stage: string;
  activities: Activity[];
}

const modules = [
  {
    to: '/idea',
    title: 'Idea Validator',
    description: 'Score your idea, see risks, and what evidence is still missing.',
    icon: Compass,
  },
  {
    to: '/competitors',
    title: 'Competitor Intelligence',
    description: 'Competitor matrix, pricing, weaknesses, and market gaps.',
    icon: Crosshair,
  },
  {
    to: '/mvp',
    title: 'MVP Planner',
    description: 'Must-have features first, then V1 and V2 roadmaps.',
    icon: Rocket,
  },
  {
    to: '/finance',
    title: 'Financial Forecast',
    description: 'MRR, burn, runway, break-even, and best/expected/worst scenarios.',
    icon: LineChart,
  },
  {
    to: '/health',
    title: 'Health Score',
    description: 'Continuous startup analysis + next best action.',
    icon: BrainCircuit,
  },
  {
    to: '/team',
    title: 'Team Management',
    description: 'Members, roles, and tasks in one workspace.',
    icon: Users,
  },
];

const actionLabels: Record<string, string> = {
  idea_validated: 'Idea validated',
  finance_forecasted: 'Financial forecast',
  competitors_analyzed: 'Competitor analysis',
  health_computed: 'Health score computed',
};

export function Dashboard() {
  const { current } = useStartup();
  const [detail, setDetail] = useState<StartupDetail | null>(null);

  useEffect(() => {
    if (!current) return;
    void api<StartupDetail>(`/startups/${current.id}`).then(setDetail);
  }, [current?.id]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">
          {current?.name ?? 'Startup OS'}
        </h1>
        <p className="text-sm text-muted-foreground">
          The operating system for building a startup from idea to investment.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm text-muted-foreground">Stage</CardTitle>
          </CardHeader>
          <CardContent className="text-2xl font-semibold capitalize">
            {detail?.stage ?? current?.stage ?? '—'}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm text-muted-foreground">Team members</CardTitle>
          </CardHeader>
          <CardContent className="text-2xl font-semibold">
            {current?._count.team ?? 0}
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm text-muted-foreground">Competitors mapped</CardTitle>
          </CardHeader>
          <CardContent className="text-2xl font-semibold">
            {current?._count.competitors ?? 0}
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {modules.map((m) => (
          <Link key={m.to} to={m.to}>
            <Card className="h-full transition-colors hover:border-primary/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <m.icon className="h-4 w-4" />
                  {m.title}
                </CardTitle>
                <CardDescription>{m.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <Badge variant="secondary">AI Agent</Badge>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {detail && detail.activities.length > 0 ? (
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Recent activity</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {detail.activities.map((a) => (
              <div
                key={a.id}
                className="flex items-center justify-between rounded-md border px-3 py-2 text-sm"
              >
                <div>
                  <p className="font-medium">{actionLabels[a.action] ?? a.action}</p>
                  {a.detail ? (
                    <p className="text-xs text-muted-foreground">{a.detail}</p>
                  ) : null}
                </div>
                <span className="text-xs text-muted-foreground">
                  {new Date(a.createdAt).toLocaleString()}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>
      ) : null}
    </div>
  );
}
