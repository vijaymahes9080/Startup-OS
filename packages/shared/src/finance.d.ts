export interface FinanceInput {
    productPrice: number;
    expectedUsers: number;
    monthlyExpenses: number;
    employeeSalaries: number;
    marketingBudget: number;
    infrastructureCost: number;
    cashOnHand: number;
}
export interface FinanceScenario {
    label: 'best' | 'expected' | 'worst';
    mrr: number;
    arr: number;
    monthlyBurn: number;
    runwayMonths: number;
    breakEvenMonth: number | null;
    cac: number;
    ltv: number;
    ltvCac: number;
}
export interface FinancialForecastResult {
    scenarios: FinanceScenario[];
    breakdown: {
        revenuePerMonth: number;
        fixedCosts: number;
        grossProfitPerMonth: number;
        burnRate: number;
    };
}
