import { useState } from 'react';
import type { FinanceInput, FinancialForecastResult } from '@startup-os/shared';
import { api } from '@/lib/utils';
import { useStartup } from '@/lib/startup';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { StatCard } from '@/components/ui/stat-card';
import { useToast } from '@/components/ui/toast';
import { Calculator, DollarSign, LineChart as ChartIcon, Sparkles, TrendingUp } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

const defaultInput: FinanceInput = {
  productPrice: 500,
  expectedUsers: 1000,
  monthlyExpenses: 50000,
  employeeSalaries: 120000,
  marketingBudget: 60000,
  infrastructureCost: 20000,
  cashOnHand: 500000,
};

const fields: { key: keyof FinanceInput; label: string }[] = [
  { key: 'productPrice', label: 'Product price (₹)' },
  { key: 'expectedUsers', label: 'Expected users' },
  { key: 'monthlyExpenses', label: 'Monthly expenses (₹)' },
  { key: 'employeeSalaries', label: 'Employee salaries (₹)' },
  { key: 'marketingBudget', label: 'Marketing budget (₹)' },
  { key: 'infrastructureCost', label: 'Infrastructure cost (₹)' },
  { key: 'cashOnHand', label: 'Cash on hand (₹)' },
];

const inr = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

export function FinancialForecast() {
  const { current } = useStartup();
  const [input, setInput] = useState<FinanceInput>(defaultInput);
  const [result, setResult] = useState<FinancialForecastResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { toast } = useToast();

  function update(key: keyof FinanceInput, value: string): void {
    setInput((prev) => ({ ...prev, [key]: Number(value) || 0 }));
  }

  async function forecast(): Promise<void> {
    if (!current) return;
    setLoading(true);
    setError('');
    try {
      const res = await api<FinancialForecastResult>(`/startups/${current.id}/finance`, {
        method: 'PUT',
        body: input,
      });
      setResult(res);
      toast({
        title: 'Forecast Calculated!',
        description: `Expected MRR: ${inr.format(res.scenarios[1].mrr)}`,
        type: 'success',
      });
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      setError(msg);
      toast({ title: 'Forecast Error', description: msg, type: 'error' });
    } finally {
      setLoading(false);
    }
  }

  const chartData =
    result?.scenarios.map((s) => ({
      name: s.label.toUpperCase(),
      MRR: s.mrr,
      ARR: s.arr,
    })) ?? [];

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
            Financial Forecast
          </h1>
          <Badge variant="outline" className="border-violet-500/40 bg-violet-500/10 text-violet-300 text-xs">
            <ChartIcon className="h-3 w-3 mr-1" />
            Financial Engine
          </Badge>
        </div>
        <p className="text-xs text-muted-foreground">
          Unit economics, runway projections, and scenario comparison (Best / Expected / Worst).
        </p>
      </div>

      {/* Assumptions Input Form */}
      <Card className="glass-card">
        <CardHeader className="pb-3 border-b border-border/40">
          <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
            <Calculator className="h-4 w-4 text-violet-400" />
            Unit Economics & Operational Cost Parameters
          </CardTitle>
          <CardDescription className="text-xs text-muted-foreground">
            Adjust pricing, projected user growth, and cost breakdown.
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-4 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {fields.map((f) => (
              <div key={f.key} className="space-y-1.5">
                <Label className="text-xs font-medium text-foreground">{f.label}</Label>
                <Input
                  type="number"
                  value={input[f.key]}
                  onChange={(e) => update(f.key, e.target.value)}
                  className="bg-background/50 border-border/60 text-xs focus:border-violet-500"
                />
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between pt-2">
            {error ? <p className="text-xs text-destructive">{error}</p> : <div />}
            <Button
              onClick={forecast}
              disabled={loading}
              className="bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-md shadow-violet-500/20 hover:from-violet-500 hover:to-indigo-500 text-xs px-5"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <Sparkles className="h-3.5 w-3.5 animate-spin" />
                  Calculating Models...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <TrendingUp className="h-3.5 w-3.5" />
                  Generate Forecast
                </span>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {result ? (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard
              title="MRR (Expected)"
              value={inr.format(result.scenarios[1].mrr)}
              subtitle="Monthly recurring"
              icon={DollarSign}
            />
            <StatCard
              title="ARR (Expected)"
              value={inr.format(result.scenarios[1].arr)}
              subtitle="Annualized run rate"
              icon={TrendingUp}
            />
            <StatCard
              title="Monthly Burn"
              value={inr.format(result.breakdown.burnRate)}
              subtitle="Total operating outflow"
              icon={ChartIcon}
            />
            <StatCard
              title="Expected Runway"
              value={
                result.scenarios[1].runwayMonths === Infinity
                  ? '∞'
                  : `${result.scenarios[1].runwayMonths} Months`
              }
              subtitle="Cash runway left"
              icon={Calculator}
            />
          </div>

          {/* Scenario Comparison Chart */}
          <Card className="glass-card">
            <CardHeader className="pb-3 border-b border-border/40">
              <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Revenue Projection Scenarios
              </CardTitle>
            </CardHeader>
            <CardContent className="h-72 pt-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
                  <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} />
                  <YAxis stroke="#94a3b8" fontSize={10} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(15, 23, 42, 0.9)',
                      borderColor: 'rgba(255,255,255,0.1)',
                      borderRadius: '8px',
                      fontSize: '12px',
                    }}
                  />
                  <Legend />
                  <Bar dataKey="MRR" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="ARR" fill="#6366f1" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Scenario Breakdown Cards */}
          <div className="grid gap-4 md:grid-cols-3">
            {result.scenarios.map((s) => (
              <Card key={s.label} className="glass-card">
                <CardHeader className="pb-3 border-b border-border/40 flex flex-row items-center justify-between">
                  <CardTitle className="text-xs font-bold capitalize text-foreground flex items-center gap-2">
                    {s.label} Scenario
                  </CardTitle>
                  {s.label === 'expected' ? (
                    <Badge variant="secondary" className="bg-violet-500/20 text-violet-300 text-[10px]">
                      Base Case
                    </Badge>
                  ) : null}
                </CardHeader>
                <CardContent className="pt-4 space-y-2 text-xs">
                  <div className="flex justify-between py-1 border-b border-border/20">
                    <span className="text-muted-foreground">MRR</span>
                    <span className="font-semibold text-foreground">{inr.format(s.mrr)}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border/20">
                    <span className="text-muted-foreground">Break-even</span>
                    <span className="font-medium text-emerald-400 font-mono">
                      {s.breakEvenMonth ? `Month ${s.breakEvenMonth}` : 'Not in 12 mo'}
                    </span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-border/20">
                    <span className="text-muted-foreground">CAC</span>
                    <span className="font-mono text-muted-foreground">{inr.format(s.cac)}</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-muted-foreground">LTV / CAC</span>
                    <span className="font-bold text-violet-400 font-mono">{s.ltvCac}x</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </>
      ) : null}
    </div>
  );
}

