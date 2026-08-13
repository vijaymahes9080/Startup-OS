import type { CompetitorInput, CompetitorIntelligenceResult } from '@startup-os/shared';
import type { Agent, AgentContext } from '../types.js';
import { pickJson } from '../util.js';

const MOCK: CompetitorIntelligenceResult = {
  competitors: [
    { name: 'Competitor A', pricing: 2, features: 'High', target: 'SMB', weakness: 'Expensive' },
    { name: 'Competitor B', pricing: 1, features: 'Medium', target: 'Students', weakness: 'Limited AI' },
    { name: 'Competitor C', pricing: 3, features: 'High', target: 'Enterprise', weakness: 'Complex' },
  ],
  gaps: [
    'No competitor serves rural/small clinics at an accessible price point',
    'None combine vernacular language with offline-first support',
  ],
  opportunity:
    'Build a low-cost, offline-first, vernacular AI assistant for rural clinics that larger players overlook.',
};

export class CompetitorAgent
  implements Agent<CompetitorInput, CompetitorIntelligenceResult>
{
  readonly name = 'competitor';

  async run(input: CompetitorInput, ctx: AgentContext): Promise<CompetitorIntelligenceResult> {
    ctx.log?.(`[competitor] researching: ${input.idea}`);
    if (!ctx.llm.enabled) return MOCK;

    const res = await ctx.llm.json<CompetitorIntelligenceResult>(
      'You are a market intelligence analyst. Build a competitor matrix and identify gaps the founder can exploit.',
      `Idea: ${input.idea}. Return JSON: { competitors: [{name, pricing (1-3), features, target, weakness}], gaps: string[], opportunity: string }`,
    );
    const parsed = pickJson<CompetitorIntelligenceResult>(res);
    if ('error' in parsed) {
      ctx.log?.(`[competitor] LLM error, using mock: ${parsed.error}`);
      return MOCK;
    }
    return parsed.data;
  }
}
