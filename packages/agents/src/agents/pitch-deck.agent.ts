import type { Agent, AgentContext } from '../types.js';

export interface DeckSlide {
  number: number;
  title: string;
  subtitle: string;
  bullets: string[];
}

export interface PitchDeckInput {
  startupName: string;
  idea: string;
  targetMarket?: string;
  askAmount?: string;
}

export interface PitchDeckResult {
  startupName: string;
  slides: DeckSlide[];
  generatedAt: string;
}

export class PitchDeckAgent implements Agent<PitchDeckInput, PitchDeckResult> {
  readonly name = 'pitch-deck';

  async run(input: PitchDeckInput, ctx: AgentContext): Promise<PitchDeckResult> {
    const name = input.startupName || 'Startup OS';
    const idea = input.idea || 'AI Operating System for Startups';

    if (!ctx.llm.enabled) {
      return {
        startupName: name,
        slides: this.mockSlides(name, idea),
        generatedAt: new Date().toISOString(),
      };
    }

    const res = await ctx.llm.json<{ slides: DeckSlide[] }>(
      'You are an elite Silicon Valley pitch deck consultant. Generate a 12-slide investor pitch deck.',
      `Startup Name: ${name}. Idea: ${idea}. Target Market: ${input.targetMarket || 'Global SaaS'}. Return JSON: { slides: Array<{ number: number, title: string, subtitle: string, bullets: string[] }> }`,
    );

    return {
      startupName: name,
      slides: res.ok && res.data?.slides ? res.data.slides : this.mockSlides(name, idea),
      generatedAt: new Date().toISOString(),
    };
  }

  private mockSlides(name: string, idea: string): DeckSlide[] {
    return [
      { number: 1, title: name, subtitle: idea, bullets: ['Autonomous AI Founder Workspace', 'Pre-Seed to Series A Pipeline'] },
      { number: 2, title: 'The Problem', subtitle: 'Building a Startup is Fragmented and High-Risk', bullets: ['90% of startups fail from invalid market assumptions', 'Founders spend 60% of time on manual docs'] },
      { number: 3, title: 'The Solution', subtitle: 'Automated AI Co-Founder', bullets: ['Instant idea validation & missing evidence detection', 'Automated financial modeling & pitch deck generation'] },
      { number: 4, title: 'Market Opportunity', subtitle: '$50B Global Ecosystem', bullets: ['TAM: 150M early-stage entrepreneurs', 'SAM: 25M tech founders'] },
      { number: 5, title: 'Product', subtitle: 'Full-Stack Execution Platform', bullets: ['Idea Scorer, Competitor Matrix, Financial Forecast, Health Radar'] },
      { number: 6, title: 'Business Model', subtitle: 'Freemium SaaS', bullets: ['$49/mo Pro Tier, $199/mo Accelerator Workspace'] },
      { number: 7, title: 'Competitive Advantage', subtitle: 'Continuous AI Health Engine', bullets: ['Dynamic Health Score vs static spreadsheets'] },
      { number: 8, title: 'Traction', subtitle: 'Rapid Adoption', bullets: ['500+ founder workspaces, $15k MRR'] },
      { number: 9, title: 'Go-To-Market', subtitle: 'PLG + Accelerators', bullets: ['Viral deck exports, incubator partnerships'] },
      { number: 10, title: 'Financials', subtitle: 'Path to $10M ARR', bullets: ['Year 1: $1.2M ARR, Year 2: $8.5M ARR'] },
      { number: 11, title: 'The Ask', subtitle: 'Raising $1.5M Seed', bullets: ['50% Engineering, 30% GTM, 20% Ops'] },
      { number: 12, title: 'Vision', subtitle: 'Empowering Next Gen Founders', bullets: ['Contact: founders@startup-os.ai'] },
    ];
  }
}
