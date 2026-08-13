import type { MvpInput, MvpPlan } from '@startup-os/shared';
import type { Agent, AgentContext } from '../types.js';
import { pickJson } from '../util.js';

const MOCK: MvpPlan = {
  coreProblem: 'Founders cannot easily validate whether an idea is worth building.',
  mustHaveFeatures: ['Landing page', 'Idea capture', 'Validation checklist'],
  mvp: ['Registration', 'Idea validator', 'Basic dashboard'],
  v1: ['Competitor intelligence', 'MVP planner', 'Financial forecast'],
  v2: ['Investor deck', 'Team management', 'Startup health score'],
  roadmap: [
    'Week 1-2: auth + idea capture',
    'Week 3-4: validator engine',
    'Week 5-6: dashboard + reports',
  ],
  techStack: ['React', 'NestJS', 'PostgreSQL', 'Redis'],
  databaseSchema: ['users', 'startups', 'ideas', 'competitors', 'finances'],
  apiRequirements: ['POST /startups', 'POST /startups/:id/validate', 'GET /startups/:id/summary'],
  userStories: [
    'As a founder, I can submit my idea and get a validation score.',
    'As a founder, I can see what evidence is still missing.',
  ],
  devTasks: [
    'Set up monorepo tooling',
    'Implement auth',
    'Build idea validator endpoint',
    'Build dashboard UI',
  ],
  estimatedEffort: '4-6 weeks for a single full-stack developer',
};

export class MvpAgent implements Agent<MvpInput, MvpPlan> {
  readonly name = 'mvp';

  async run(input: MvpInput, ctx: AgentContext): Promise<MvpPlan> {
    ctx.log?.(`[mvp] planning: ${input.idea}`);
    if (!ctx.llm.enabled) return { ...MOCK, coreProblem: `${input.idea}: core problem` };

    const res = await ctx.llm.json<MvpPlan>(
      'You are a product strategist. Plan an MVP: must-have features first, later phases, roadmap, stack, schema, and effort. Never over-scope the MVP.',
      `Plan an MVP for: ${input.idea}. Return JSON matching the MvpPlan shape.`,
    );
    const parsed = pickJson<MvpPlan>(res);
    if ('error' in parsed) {
      ctx.log?.(`[mvp] LLM error, using mock: ${parsed.error}`);
      return { ...MOCK, coreProblem: `${input.idea}: core problem` };
    }
    return parsed.data;
  }
}
