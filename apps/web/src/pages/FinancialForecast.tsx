import { useState } from 'react';
import type { FinanceInput, FinancialForecastResult } from '@startup-os/shared';
import { api } from '@/lib/utils';
import { useStartup } from '@/lib/startup';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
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

  function update(key: keyof FinanceInput, value: string): void {
    setInput((prev) => ({ ...prev, [key]: Number(value) || 0 }));
  }

  async function forecast(): Promise<void> {
    if (!current) return;
    setLoading(true);
    setError('');
    try {
      setResult(
        await api<FinancialForecastResult>(`/startups/${current.id}/finance`, {
          method: 'PUT',
          body: input,
        }),
      );
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setLoading(false);
    }
  }

  const chartData =
    result?.scenarios.map((s) => ({
      name: s.label,
      MRR: s.mrr,
      ARR: s.arr,
    })) ?? [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Financial Forecast</h1>
        <p className="text-sm text-muted-foreground">
          MRR, burn rate, runway, break-even — with best / expected / worst scenarios.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Assumptions</CardTitle>
          <CardDescription>Fill in your unit economics to project 12 months.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {fields.map((f) => (
            <div key={f.key} className="space-y-2">
              <Label>{f.label}</Label>
              <Input
                type="number"
                value={input[f.key]}
                onChange={(e) => update(f.key, e.target.value)}
              />
            </div>
          ))}
        </CardContent>
      </Card>

      <div className="flex items-center gap-4">
        <Button onClick={forecast} disabled={loading}>
          {loading ? 'Forecasting…' : 'Generate Forecast'}
        </Button>
        {error ? <span className="text-sm text-destructive">{error}</span> : null}
      </div>

      {result ? (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-sm text-muted-foreground">MRR (expected)</CardTitle>
              </CardHeader>
              <CardContent className="text-2xl font-semibold">
                {inr.format(result.scenarios[1].mrr)}
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm text-muted-foreground">ARR (expected)</CardTitle>
              </CardHeader>
              <CardContent className="text-2xl font-semibold">
                {inr.format(result.scenarios[1].arr)}
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm text-muted-foreground">Monthly burn</CardTitle>
              </CardHeader>
              <CardContent className="text-2xl font-semibold">
                {inr.format(result.breakdown.burnRate)}
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-sm text-muted-foreground">Runway (expected)</CardTitle>
              </CardHeader>
              <CardContent className="text-2xl font-semibold">
                {result.scenarios[1].runwayMonths === Infinity
                  ? '∞'
                  : `${result.scenarios[1].runwayMonths} mo`}
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Scenario comparison</CardTitle>
            </CardHeader>
            <CardContent className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="MRR" fill="hsl(240 5.9% 10%)" />
                  <Bar dataKey="ARR" fill="hsl(240 3.8% 46.1%)" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-3">
            {result.scenarios.map((s) => (
              <Card key={s.label}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-sm capitalize">
                    {s.label}
                    {s.label === 'expected' ? <Badge>Base case</Badge> : null}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-1 text-sm">
                  <p className="flex justify-between">
                    <span className="text-muted-foreground">MRR</span>
                    <span>{inr.format(s.mrr)}</span>
                  </p>
                  <p className="flex justify-between">
                    <span className="text-muted-foreground">Break-even</span>
                    <span>{s.breakEvenMonth ? `Month ${s.breakEvenMonth}` : 'Not in 12 mo'}</span>
                  </p>
                  <p className="flex justify-between">
                    <span className="text-muted-foreground">CAC</span>
                    <span>{inr.format(s.cac)}</span>
                  </p>
                  <p className="flex justify-between">
                    <span className="text-muted-foreground">LTV / CAC</span>
                    <span>{s.ltvCac}x</span>
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </>
      ) : null}
    </div>
  );
}
