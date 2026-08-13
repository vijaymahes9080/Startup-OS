import type {
  HealthDimension,
  HealthScore,
  IntelligenceInput,
} from '@startup-os/shared';
import type { Agent, AgentContext } from '../types.js';
import { clampScore } from '../util.js';

const DIMENSIONS: HealthDimension[] = [
  'problem',
  'market',
  'product',
  'competition',
  'revenue',
  'team',
  'finance',
];

export class IntelligenceAgent
  implements Agent<IntelligenceInput, HealthScore>
{
  readonly name = 'intelligence';

  async run(input: IntelligenceInput, ctx: AgentContext): Promise<HealthScore> {
    const s = ctx.startup;
    const idea = s?.idea ?? '';
    const scores = this.scoreDimensions(idea, ctx);
    const overall = Math.round(
      DIMENSIONS.reduce((sum, d) => sum + scores[d], 0) / DIMENSIONS.length,
    );
    const weakest = DIMENSIONS.reduce((a, b) => (scores[a] <= scores[b] ? a : b));
    const computedAt = new Date().toISOString();

    if (!ctx.llm.enabled) {
      return {
        overall,
        dimensions: scores,
        nextBestAction: this.mockAction(weakest, idea),
        computedAt,
      };
    }

    const res = await ctx.llm.json<{ nextBestAction: string }>(
      'You are a startup advisor. Given the health score, recommend exactly one concrete next best action a founder should take this week.',
      `Health scores: ${JSON.stringify(scores)}. Weakest dimension: ${weakest}. Idea: ${idea}. Return JSON: { nextBestAction: string }`,
    );
    const nextBestAction =
      res.ok && res.data?.nextBestAction ? res.data.nextBestAction : this.mockAction(weakest, idea);

    return { overall, dimensions: scores, nextBestAction, computedAt };
  }

  private scoreDimensions(idea: string, ctx?: AgentContext): Record<HealthDimension, number> {
    const hasIdea = idea.trim().length > 0;
    const ideaLengthBonus = Math.min(20, Math.floor(idea.length / 20));
    const stage = ctx?.startup?.stage?.toLowerCase() ?? 'idea';

    let stageMultiplier = 1.0;
    if (stage === 'validation') stageMultiplier = 1.15;
    if (stage === 'mvp') stageMultiplier = 1.3;
    if (stage === 'launch') stageMultiplier = 1.5;
    if (stage === 'funding') stageMultiplier = 1.7;

    return {
      problem: clampScore(Math.round((hasIdea ? 55 + ideaLengthBonus : 20) * stageMultiplier)),
      market: clampScore(Math.round((hasIdea ? 45 + ideaLengthBonus : 15) * stageMultiplier)),
      product: clampScore(Math.round((hasIdea ? 35 : 10) * stageMultiplier)),
      competition: clampScore(Math.round((hasIdea ? 50 : 10) * stageMultiplier)),
      revenue: clampScore(Math.round(15 * stageMultiplier)),
      team: clampScore(Math.round(30 * stageMultiplier)),
      finance: clampScore(Math.round(25 * stageMultiplier)),
    };
  }

  private mockAction(weakest: HealthDimension, idea: string): string {
    const base = idea ? ` for "${idea}"` : '';
    switch (weakest) {
      case 'problem':
        return `Interview 15 potential customers${base} before adding another MVP feature.`;
      case 'market':
        return `Validate the market size${base} with at least 3 sourced data points.`;
      case 'product':
        return `Ship a tiny single-feature MVP${base} and get 10 users on it.`;
      case 'competition':
        return `Build a competitor feature matrix${base} and write down your wedge.`;
      case 'revenue':
        return `Get your first 5 paying customers${base} before scaling spend.`;
      case 'team':
        return `Define one clear owner per critical role${base} and set weekly goals.`;
      case 'finance':
        return `Project 12 months of burn${base} and set a runway milestone.`;
    }
  }
}
