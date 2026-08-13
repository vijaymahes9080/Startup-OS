import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity as ActivityIcon,
  BrainCircuit,
  Compass,
  Crosshair,
  LineChart,
  Rocket,
  ShieldAlert,
  Sparkles,
  Users,
} from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { StatCard } from '@/components/ui/stat-card';
import { SkeletonGrid } from '@/components/ui/skeleton-loader';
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

const STAGES = ['Idea', 'Validation', 'MVP', 'Launch', 'Funding'];

const modules = [
  {
    to: '/idea',
    title: 'Idea Validator',
    description: 'Score your idea, see risks, and what evidence is still missing.',
    icon: Compass,
    badge: 'Core AI',
  },
  {
    to: '/competitors',
    title: 'Competitor Intelligence',
    description: 'Competitor matrix, pricing, weaknesses, and market gaps.',
    icon: Crosshair,
    badge: 'Intel Agent',
  },
  {
    to: '/mvp',
    title: 'MVP Planner',
    description: 'Must-have features first, then V1 and V2 roadmaps.',
    icon: Rocket,
    badge: 'Roadmap AI',
  },
  {
    to: '/finance',
    title: 'Financial Forecast',
    description: 'MRR, burn, runway, break-even, and scenarios.',
    icon: LineChart,
    badge: 'Finance AI',
  },
  {
    to: '/health',
    title: 'Health Score',
    description: 'Continuous startup analysis + next best action.',
    icon: BrainCircuit,
    badge: 'Master Agent',
  },
  {
    to: '/team',
    title: 'Team Management',
    description: 'Members, roles, and tasks in one workspace.',
    icon: Users,
    badge: 'Workspace',
  },
];

const actionLabels: Record<string, string> = {
  idea_validated: 'Idea validated',
  finance_forecasted: 'Financial forecast computed',
  competitors_analyzed: 'Competitor matrix generated',
  health_computed: 'Health score re-calculated',
};

export function Dashboard() {
  const { current } = useStartup();
  const [detail, setDetail] = useState<StartupDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!current) return;
    setLoading(true);
    api<StartupDetail>(`/startups/${current.id}`)
      .then(setDetail)
      .finally(() => setLoading(false));
  }, [current?.id]);

  const currentStageIndex = STAGES.findIndex(
    (s) => s.toLowerCase() === (detail?.stage ?? current?.stage ?? 'idea').toLowerCase(),
  );

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
              {current?.name ?? 'Startup OS'}
            </h1>
            <Badge variant="outline" className="border-violet-500/40 bg-violet-500/10 text-violet-300 text-xs">
              <Sparkles className="h-3 w-3 mr-1" />
              Active Workspace
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            AI-powered startup operating system · Idea to Investment pipeline
          </p>
        </div>
      </div>

      {/* Stage Progression Bar */}
      <Card className="glass-card overflow-hidden">
        <CardHeader className="py-3.5 px-5 border-b border-border/40">
          <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center justify-between">
            <span>Startup Maturity Stage</span>
            <span className="text-violet-400 font-bold capitalize">{detail?.stage ?? current?.stage ?? 'Idea'} Stage</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-5">
          <div className="relative flex items-center justify-between">
            <div className="absolute left-0 top-1/2 -z-0 h-1 w-full -translate-y-1/2 bg-muted/60" />
            <div
              className="absolute left-0 top-1/2 -z-0 h-1 -translate-y-1/2 bg-gradient-to-r from-violet-600 to-indigo-500 transition-all duration-500"
              style={{
                width: `${Math.max(0, (currentStageIndex / (STAGES.length - 1)) * 100)}%`,
              }}
            />
            {STAGES.map((s, idx) => {
              const isPassed = idx <= currentStageIndex;
              const isCurrent = idx === currentStageIndex;
              return (
                <div key={s} className="relative z-10 flex flex-col items-center gap-2">
                  <div
                    className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition-all ${
                      isCurrent
                        ? 'bg-gradient-to-tr from-violet-600 to-indigo-500 text-white ring-4 ring-violet-500/30 scale-110'
                        : isPassed
                          ? 'bg-violet-600 text-white'
                          : 'bg-muted text-muted-foreground border border-border'
                    }`}
                  >
                    {idx + 1}
                  </div>
                  <span
                    className={`text-[11px] font-medium ${
                      isCurrent ? 'text-violet-300 font-bold' : isPassed ? 'text-foreground' : 'text-muted-foreground'
                    }`}
                  >
                    {s}
                  </span>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* KPI Cards Grid */}
      {loading ? (
        <SkeletonGrid count={3} />
      ) : (
        <div className="grid gap-4 sm:grid-cols-3">
          <StatCard
            title="Startup Stage"
            value={detail?.stage ?? current?.stage ?? 'Idea'}
            subtitle="Current milestone"
            icon={Rocket}
          />
          <StatCard
            title="Team Members"
            value={current?._count.team ?? 1}
            subtitle="Active collaborators"
            icon={Users}
            trend={{ value: 12, label: 'growth' }}
          />
          <StatCard
            title="Competitors Mapped"
            value={current?._count.competitors ?? 0}
            subtitle="Intelligence matrix"
            icon={Crosshair}
          />
        </div>
      )}

      {/* AI Modules Grid */}
      <div className="space-y-3">
        <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Core AI Command Center
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((m) => (
            <Link key={m.to} to={m.to}>
              <Card className="glass-card h-full transition-all duration-300 hover:border-violet-500/50 hover:shadow-xl hover:shadow-violet-500/10 group">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-500/10 text-violet-400 group-hover:bg-violet-600 group-hover:text-white transition-colors">
                      <m.icon className="h-5 w-5" />
                    </div>
                    <Badge variant="secondary" className="bg-violet-500/10 text-violet-300 border-violet-500/20 text-[10px]">
                      {m.badge}
                    </Badge>
                  </div>
                  <CardTitle className="text-base font-semibold mt-3 text-foreground group-hover:text-violet-300 transition-colors">
                    {m.title}
                  </CardTitle>
                  <CardDescription className="text-xs text-muted-foreground leading-relaxed">
                    {m.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      {/* Activity Timeline */}
      {detail && detail.activities.length > 0 ? (
        <Card className="glass-card">
          <CardHeader className="pb-3 border-b border-border/40">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <ActivityIcon className="h-4 w-4 text-violet-400" />
              Recent AI Intelligence Activity
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-4 space-y-3">
            {detail.activities.map((a) => (
              <div
                key={a.id}
                className="flex items-center justify-between rounded-lg border border-border/40 bg-background/40 p-3 text-xs transition-colors hover:bg-background/80"
              >
                <div className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-violet-400 animate-pulse" />
                  <div>
                    <p className="font-semibold text-foreground">
                      {actionLabels[a.action] ?? a.action}
                    </p>
                    {a.detail ? (
                      <p className="text-[11px] text-muted-foreground mt-0.5">{a.detail}</p>
                    ) : null}
                  </div>
                </div>
                <span className="text-[10px] text-muted-foreground font-mono">
                  {new Date(a.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>
      ) : null}
    </div>
  );
}

