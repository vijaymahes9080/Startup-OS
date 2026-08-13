import type { IdeaInput, IdeaValidationResult } from '@startup-os/shared';
import type { Agent, AgentContext } from '../types.js';
import { pickJson, clampScore } from '../util.js';

const MOCK: IdeaValidationResult = {
  idea: 'AI platform for rural healthcare',
  problem:
    'Rural patients lack access to affordable, timely primary healthcare and qualified doctors.',
  targetCustomers: [
    'Rural clinics and primary health centers',
    'Patients in tier-3/4 towns',
    'NGOs and state health programs',
  ],
  marketSizeEstimate: 'INR 60B+ TAM across rural healthcare in India',
  painPoints: [
    'Doctor shortage in rural areas',
    'Long travel distances for basic consultations',
    'No structured health records',
  ],
  existingSolutions: [
    'Telemedicine aggregators (urban-first)',
    'Generic symptom-checker chatbots',
    'Offline health camps',
  ],
  uniquenessScore: 82,
  feasibilityScore: 74,
  businessPotential: 78,
  risks: [
    'Last-mile connectivity and device access',
    'Health data regulation (DPDP)',
    'Behavior change among older patients',
  ],
  validationExperiments: [
    'Interview 15 rural health workers',
    'Landing page with signup intent test',
    'Run a WhatsApp-based pilot in one village',
  ],
  ideaScore: 82,
  missingEvidence: [
    'No verified interviews with target users yet',
    'Market size is an estimate, not sourced research',
    'No competitive pricing data collected',
  ],
};

export class IdeaAgent implements Agent<IdeaInput, IdeaValidationResult> {
  readonly name = 'idea';

  async run(input: IdeaInput, ctx: AgentContext): Promise<IdeaValidationResult> {
    ctx.log?.(`[idea] validating: ${input.idea}`);
    if (!ctx.llm.enabled) return { ...MOCK, idea: input.idea };

    const res = await ctx.llm.json<IdeaValidationResult>(
      'You are a startup idea validation expert. Assess feasibility, market, and risk, and always list the evidence the founder is still missing.',
      `Validate this startup idea and return JSON: ${JSON.stringify(input)}`,
    );
    const parsed = pickJson<IdeaValidationResult>(res);
    if ('error' in parsed) {
      ctx.log?.(`[idea] LLM error, using mock: ${parsed.error}`);
      return { ...MOCK, idea: input.idea };
    }
    return {
      ...parsed.data,
      uniquenessScore: clampScore(parsed.data.uniquenessScore),
      feasibilityScore: clampScore(parsed.data.feasibilityScore),
      businessPotential: clampScore(parsed.data.businessPotential),
      ideaScore: clampScore(parsed.data.ideaScore),
    };
  }
}
