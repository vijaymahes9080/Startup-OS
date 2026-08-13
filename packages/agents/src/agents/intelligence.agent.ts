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
    const scores = this.scoreDimensions(idea);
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

  private scoreDimensions(idea: string): Record<HealthDimension, number> {
    const hasIdea = idea.trim().length > 0;
    return {
      problem: clampScore(hasIdea ? 62 : 20),
      market: clampScore(hasIdea ? 48 : 15),
      product: clampScore(30),
      competition: clampScore(hasIdea ? 55 : 10),
      revenue: 15,
      team: clampScore(25),
      finance: clampScore(20),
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
