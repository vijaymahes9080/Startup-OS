import type { Agent, AgentContext } from '../types.js';

export interface PitchEmailInput {
  startupName: string;
  idea: string;
  tone?: 'formal' | 'conversational' | 'bold';
  targetInvestor?: string;
}

export interface PitchEmailResult {
  subject: string;
  body: string;
  followUps: string[];
  tone: string;
  generatedAt: string;
}

export class PitchEmailAgent implements Agent<PitchEmailInput, PitchEmailResult> {
  readonly name = 'pitch-email';

  async run(input: PitchEmailInput, ctx: AgentContext): Promise<PitchEmailResult> {
    const name = input.startupName || 'Startup OS';
    const idea = input.idea || 'AI Operating System for Startups';
    const tone = input.tone || 'conversational';

    if (!ctx.llm.enabled) {
      return {
        subject: `Quick intro: ${name}`,
        body: `Hi! We're building ${name} (${idea}). We have 500+ active workspaces and 35% MoM growth. Raising $1.5M Seed. Would love 15 mins next week!`,
        followUps: [
          `Hi investor, wanted to bump this to top of inbox. Any time this Thursday?`,
          `Final follow up regarding ${name}'s $1.5M Seed round closing next Friday.`,
        ],
        tone,
        generatedAt: new Date().toISOString(),
      };
    }

    const res = await ctx.llm.json<{ subject: string; body: string; followUps: string[] }>(
      'You are a venture capital outreach specialist. Generate a high-converting cold email and 2 follow-ups for investors.',
      `Startup: ${name}. Idea: ${idea}. Tone: ${tone}. Return JSON: { subject: string, body: string, followUps: string[] }`,
    );

    return {
      subject: res.ok && res.data?.subject ? res.data.subject : `Quick intro: ${name}`,
      body: res.ok && res.data?.body ? res.data.body : `Hi! We're building ${name}.`,
      followUps: res.ok && res.data?.followUps ? res.data.followUps : ['Follow up email draft.'],
      tone,
      generatedAt: new Date().toISOString(),
    };
  }
}
