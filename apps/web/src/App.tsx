import { NavLink, Route, Routes } from 'react-router-dom';
import {
  BrainCircuit,
  Compass,
  Crosshair,
  Handshake,
  LayoutDashboard,
  LineChart,
  Rocket,
  Users,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Dashboard } from '@/pages/Dashboard';
import { IdeaValidator } from '@/pages/IdeaValidator';
import { CompetitorIntelligence } from '@/pages/CompetitorIntelligence';
import { MvpPlanner } from '@/pages/MvpPlanner';
import { FinancialForecast } from '@/pages/FinancialForecast';
import { HealthScore } from '@/pages/HealthScore';
import { Team } from '@/pages/Team';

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
  return (
    <aside className="flex h-screen w-60 shrink-0 flex-col border-r bg-card">
      <div className="flex h-14 items-center gap-2 border-b px-4">
        <Handshake className="h-5 w-5" />
        <span className="text-sm font-semibold">Startup OS</span>
      </div>
      <nav className="flex-1 space-y-1 p-3">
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
      <div className="border-t p-3 text-xs text-muted-foreground">
        Idea → Validate → Build → Fund
      </div>
    </aside>
  );
}

export default function App() {
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <main className="flex-1 overflow-y-auto p-8">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/idea" element={<IdeaValidator />} />
          <Route path="/competitors" element={<CompetitorIntelligence />} />
          <Route path="/mvp" element={<MvpPlanner />} />
          <Route path="/finance" element={<FinancialForecast />} />
          <Route path="/health" element={<HealthScore />} />
          <Route path="/team" element={<Team />} />
        </Routes>
      </main>
    </div>
  );
}
