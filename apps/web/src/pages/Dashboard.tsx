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

export function Dashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Startup OS</h1>
        <p className="text-sm text-muted-foreground">
          The operating system for building a startup from idea to investment.
        </p>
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
    </div>
  );
}
