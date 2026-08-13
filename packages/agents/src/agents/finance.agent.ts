import type {
  FinanceInput,
  FinanceScenario,
  FinancialForecastResult,
} from '@startup-os/shared';
import type { Agent, AgentContext } from '../types.js';

function buildScenario(
  label: FinanceScenario['label'],
  multiplier: number,
  input: FinanceInput,
): FinanceScenario {
  const burn =
    input.monthlyExpenses + input.employeeSalaries + input.marketingBudget + input.infrastructureCost;
  const mrr = Math.round(input.expectedUsers * input.productPrice * multiplier);
  const arr = mrr * 12;
  const runwayMonths =
    burn > 0 ? Math.max(0, Math.round((input.cashOnHand / burn) * 10) / 10) : Infinity;

  let breakEvenMonth: number | null = null;
  if (mrr >= burn) {
    breakEvenMonth = 1;
  } else if (mrr > 0) {
    const months = Math.ceil((burn / mrr) * 12);
    breakEvenMonth = months <= 12 ? months : null;
  }

  const newCustomersPerMonth = Math.max(1, Math.round(input.expectedUsers / 12));
  const cac = Math.round(input.marketingBudget / newCustomersPerMonth);
  const ltv = Math.round(input.productPrice * 12 * 0.7);
  const ltvCac = cac > 0 ? Math.round((ltv / cac) * 10) / 10 : 0;

  return {
    label,
    mrr,
    arr,
    monthlyBurn: burn,
    runwayMonths,
    breakEvenMonth,
    cac,
    ltv,
    ltvCac,
  };
}

export class FinanceAgent implements Agent<FinanceInput, FinancialForecastResult> {
  readonly name = 'finance';

  async run(input: FinanceInput): Promise<FinancialForecastResult> {
    const burn =
      input.monthlyExpenses + input.employeeSalaries + input.marketingBudget + input.infrastructureCost;
    const revenuePerMonth = input.expectedUsers * input.productPrice;
    const grossProfitPerMonth = revenuePerMonth - input.monthlyExpenses - input.infrastructureCost;

    return {
      scenarios: [
        buildScenario('worst', 0.5, input),
        buildScenario('expected', 1, input),
        buildScenario('best', 1.5, input),
      ],
      breakdown: {
        revenuePerMonth: Math.round(revenuePerMonth),
        fixedCosts: burn,
        grossProfitPerMonth: Math.round(grossProfitPerMonth),
        burnRate: burn,
      },
    };
  }
}
