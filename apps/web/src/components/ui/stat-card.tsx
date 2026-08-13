import { useEffect, useState } from 'react';
import type { LucideIcon } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface StatCardProps {
  title: string;
  value: number | string;
  subtitle?: string;
  icon?: LucideIcon;
  trend?: {
    value: number;
    label?: string;
  };
  suffix?: string;
  prefix?: string;
  className?: string;
}

export function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  suffix = '',
  prefix = '',
  className,
}: StatCardProps) {
  const isNumber = typeof value === 'number';
  const [displayValue, setDisplayValue] = useState(isNumber ? 0 : value);

  useEffect(() => {
    if (!isNumber) {
      setDisplayValue(value);
      return;
    }

    const duration = 1000;
    const steps = 30;
    const stepTime = duration / steps;
    const target = value as number;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;
      const easeOutQuad = (t: number) => t * (2 - t);
      const current = Math.round(target * easeOutQuad(progress));

      setDisplayValue(current);

      if (currentStep >= steps) {
        setDisplayValue(target);
        clearInterval(timer);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [value, isNumber]);

  return (
    <Card className={cn('glass-card relative overflow-hidden transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5', className)}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          {title}
        </CardTitle>
        {Icon ? (
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Icon className="h-4 w-4" />
          </div>
        ) : null}
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold tracking-tight text-foreground">
          {prefix}
          {displayValue}
          {suffix}
        </div>
        <div className="mt-1 flex items-center justify-between text-xs">
          {subtitle ? <span className="text-muted-foreground">{subtitle}</span> : null}
          {trend ? (
            <span
              className={cn(
                'inline-flex items-center gap-0.5 font-medium',
                trend.value >= 0 ? 'text-emerald-400' : 'text-rose-400',
              )}
            >
              {trend.value >= 0 ? '↑' : '↓'} {Math.abs(trend.value)}% {trend.label ?? 'vs last month'}
            </span>
          ) : null}
        </div>
      </CardContent>
    </Card>
  );
}
