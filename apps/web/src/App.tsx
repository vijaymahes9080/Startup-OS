import { NavLink, Route, Routes } from 'react-router-dom';
import {
  BrainCircuit,
  Compass,
  Crosshair,
  Handshake,
  LayoutDashboard,
  LineChart,
  LogOut,
  Rocket,
  Users,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { AuthProvider, useAuth } from '@/lib/auth';
import { StartupProvider, useStartup } from '@/lib/startup';
import { Dashboard } from '@/pages/Dashboard';
import { IdeaValidator } from '@/pages/IdeaValidator';
import { CompetitorIntelligence } from '@/pages/CompetitorIntelligence';
import { MvpPlanner } from '@/pages/MvpPlanner';
import { FinancialForecast } from '@/pages/FinancialForecast';
import { HealthScore } from '@/pages/HealthScore';
import { Team } from '@/pages/Team';
import { Login } from '@/pages/Login';

const nav = [
  { to: '/', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/idea', label: 'Idea Validator', icon: Compass },
  { to: '/competitors', label: 'Competitors', icon: Crosshair },
  { to: '/mvp', label: 'MVP Planner', icon: Rocket },
  { to: '/finance', label: 'Financials', icon: LineChart },
  { to: '/health', label: 'Health Score', icon: BrainCircuit, hot: true },
  { to: '/team', label: 'Team', icon: Users },
];

function Sidebar() {
  const { user, logout } = useAuth();
  const { current, startups, select } = useStartup();

  return (
    <aside className="flex h-screen w-60 shrink-0 flex-col border-r bg-card">
      <div className="flex h-14 items-center gap-2 border-b px-4">
        <Handshake className="h-5 w-5" />
        <span className="text-sm font-semibold">Startup OS</span>
      </div>
      <div className="border-b p-3">
        <select
          className="h-9 w-full rounded-md border border-input bg-background px-2 text-sm"
          value={current?.id ?? ''}
          onChange={(e) => select(e.target.value)}
        >
          {startups.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>
      </div>
      <nav className="flex-1 space-y-1 overflow-y-auto p-3">
        {nav.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground',
              )
            }
          >
            <item.icon className="h-4 w-4" />
            <span className="flex-1">{item.label}</span>
            {item.hot ? <Badge variant="outline">AI</Badge> : null}
          </NavLink>
        ))}
      </nav>
      <div className="border-t p-3">
        <p className="truncate text-sm font-medium">{user?.name}</p>
        <p className="truncate text-xs text-muted-foreground">{user?.email}</p>
        <Button variant="ghost" size="sm" className="mt-2 w-full justify-start" onClick={logout}>
          <LogOut className="h-4 w-4" />
          Sign out
        </Button>
      </div>
    </aside>
  );
}

function Shell() {
  const { token } = useAuth();
  const { loading } = useStartup();

  if (!token) {
    return <Login />;
  }

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <main className="flex-1 overflow-y-auto p-8">
        {loading ? (
          <p className="text-sm text-muted-foreground">Loading workspace…</p>
        ) : (
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/idea" element={<IdeaValidator />} />
            <Route path="/competitors" element={<CompetitorIntelligence />} />
            <Route path="/mvp" element={<MvpPlanner />} />
            <Route path="/finance" element={<FinancialForecast />} />
            <Route path="/health" element={<HealthScore />} />
            <Route path="/team" element={<Team />} />
          </Routes>
        )}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <StartupProvider>
        <Shell />
      </StartupProvider>
    </AuthProvider>
  );
}
