import { NavLink, Route, Routes } from 'react-router-dom';
import {
  BrainCircuit,
  Compass,
  Crosshair,
  Handshake,
  LayoutDashboard,
  LineChart,
  LogOut,
  Mail,
  Presentation,
  Rocket,
  Users,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { AuthProvider, useAuth } from '@/lib/auth';
import { StartupProvider, useStartup } from '@/lib/startup';
import { ToastProvider } from '@/components/ui/toast';
import { Dashboard } from '@/pages/Dashboard';
import { IdeaValidator } from '@/pages/IdeaValidator';
import { CompetitorIntelligence } from '@/pages/CompetitorIntelligence';
import { MvpPlanner } from '@/pages/MvpPlanner';
import { FinancialForecast } from '@/pages/FinancialForecast';
import { HealthScore } from '@/pages/HealthScore';
import { InvestorDeck } from '@/pages/InvestorDeck';
import { PitchEmail } from '@/pages/PitchEmail';
import { Onboarding } from '@/pages/Onboarding';
import { Team } from '@/pages/Team';
import { Login } from '@/pages/Login';

const nav = [
  { to: '/', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/idea', label: 'Idea Validator', icon: Compass },
  { to: '/competitors', label: 'Competitors', icon: Crosshair },
  { to: '/mvp', label: 'MVP Planner', icon: Rocket },
  { to: '/finance', label: 'Financials', icon: LineChart },
  { to: '/deck', label: 'Investor Deck', icon: Presentation, hot: true },
  { to: '/pitch-email', label: 'Pitch Email', icon: Mail },
  { to: '/health', label: 'Health Score', icon: BrainCircuit, hot: true },
  { to: '/team', label: 'Team', icon: Users },
];

function Sidebar() {
  const { user, logout } = useAuth();
  const { current, startups, select } = useStartup();

  return (
    <aside className="glass flex h-screen w-64 shrink-0 flex-col border-r border-border/40 bg-card/60 backdrop-blur-xl">
      <div className="flex h-16 items-center gap-3 border-b border-border/40 px-5">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-500/30">
          <Handshake className="h-5 w-5" />
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-bold tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
            Startup OS
          </span>
          <span className="text-[10px] font-medium text-violet-400">AI Platform v1.0</span>
        </div>
      </div>
      <div className="border-b border-border/40 p-3.5">
        <select
          className="h-9 w-full rounded-lg border border-border/60 bg-background/80 px-3 text-xs font-medium text-foreground transition-colors focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          value={current?.id ?? ''}
          onChange={(e) => select(e.target.value)}
        >
          {startups.map((s) => (
            <option key={s.id} value={s.id}>
              ⚡ {s.name}
            </option>
          ))}
        </select>
      </div>
      <nav className="flex-1 space-y-1.5 overflow-y-auto p-3.5">
        {nav.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-lg px-3 py-2.5 text-xs font-medium transition-all duration-200',
                isActive
                  ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-md shadow-violet-500/20 font-semibold'
                  : 'text-muted-foreground hover:bg-white/5 hover:text-foreground',
              )
            }
          >
            <item.icon className="h-4 w-4" />
            <span className="flex-1">{item.label}</span>
            {item.hot ? <Badge variant="secondary" className="bg-violet-500/20 text-violet-300 border-violet-500/30 text-[10px] px-1.5 py-0">AI</Badge> : null}
          </NavLink>
        ))}
      </nav>
      <div className="border-t border-border/40 p-4 bg-background/30">
        <div className="flex items-center gap-3 mb-3">
          <div className="relative flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 text-xs font-bold text-white ring-2 ring-violet-500/30">
            {user?.name?.[0]?.toUpperCase() ?? 'U'}
            <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-background animate-pulse" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="truncate text-xs font-semibold text-foreground">{user?.name}</p>
            <p className="truncate text-[10px] text-muted-foreground">{user?.email}</p>
          </div>
        </div>
        <Button variant="outline" size="sm" className="w-full justify-start text-xs border-border/60 hover:bg-destructive/10 hover:text-destructive hover:border-destructive/30 transition-colors" onClick={logout}>
          <LogOut className="h-3.5 w-3.5 mr-2" />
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
            <Route path="/deck" element={<InvestorDeck />} />
            <Route path="/pitch-email" element={<PitchEmail />} />
            <Route path="/onboarding" element={<Onboarding />} />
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
    <ToastProvider>
      <AuthProvider>
        <StartupProvider>
          <Shell />
        </StartupProvider>
      </AuthProvider>
    </ToastProvider>
  );
}
