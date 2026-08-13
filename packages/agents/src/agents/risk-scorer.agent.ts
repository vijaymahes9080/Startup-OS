import type { Agent, AgentContext } from '../types.js';

export type RiskCategory = 'Market' | 'Tech' | 'Team' | 'Financial' | 'Regulatory' | 'Competition';
export type RiskLevel = 'Low' | 'Medium' | 'High' | 'Critical';

export interface RiskItem {
  category: RiskCategory;
  level: RiskLevel;
  description: string;
  mitigation: string;
}

export interface RiskScorerInput {
  idea: string;
  stage?: string;
  hasRevenue?: boolean;
}

export interface RiskScorerResult {
  overallRisk: RiskLevel;
  risks: RiskItem[];
  evaluatedAt: string;
}

export class RiskScorerAgent implements Agent<RiskScorerInput, RiskScorerResult> {
  readonly name = 'risk-scorer';

  async run(input: RiskScorerInput, ctx: AgentContext): Promise<RiskScorerResult> {
    const idea = input.idea || 'Startup workspace';

    if (!ctx.llm.enabled) {
      return {
        overallRisk: 'Medium',
        risks: this.mockRisks(),
        evaluatedAt: new Date().toISOString(),
      };
    }

    const res = await ctx.llm.json<{ overallRisk: RiskLevel; risks: RiskItem[] }>(
      'You are a venture capital risk officer. Evaluate the 6 startup risk dimensions and suggest concrete mitigations.',
      `Idea: ${idea}. Return JSON: { overallRisk: 'Low'|'Medium'|'High'|'Critical', risks: Array<{ category: string, level: string, description: string, mitigation: string }> }`,
    );

    return {
      overallRisk: res.ok && res.data?.overallRisk ? res.data.overallRisk : 'Medium',
      risks: res.ok && res.data?.risks ? res.data.risks : this.mockRisks(),
      evaluatedAt: new Date().toISOString(),
    };
  }

  private mockRisks(): RiskItem[] {
    return [
      {
        category: 'Market',
        level: 'Medium',
        description: 'Customer adoption inertia and hesitation to replace existing manual workflows.',
        mitigation: 'Offer 14-day free trial and automated 1-click data import.',
      },
      {
        category: 'Tech',
        level: 'Low',
        description: 'LLM latency or API availability issues during peak traffic.',
        mitigation: 'Implement Redis caching and background agent task queue.',
      },
      {
        category: 'Team',
        level: 'High',
        description: 'Need dedicated GTM lead to complement technical founders.',
        mitigation: 'Recruit a growth marketing co-founder or advisor.',
      },
      {
        category: 'Financial',
        level: 'Medium',
        description: 'Burn rate acceleration prior to achieving self-sustaining MRR.',
        mitigation: 'Maintain 12+ months cash runway buffer.',
      },
      {
        category: 'Regulatory',
        level: 'Low',
        description: 'Data privacy compliance (GDPR / CCPA) for founder analytics.',
        mitigation: 'Encrypt user data at rest and in transit; clear data privacy policy.',
      },
      {
        category: 'Competition',
        level: 'Medium',
        description: 'Incumbents adding AI pitch generation modules.',
        mitigation: 'Focus on continuous vector Health Score and real-time next best action.',
      },
    ];
  }
}
