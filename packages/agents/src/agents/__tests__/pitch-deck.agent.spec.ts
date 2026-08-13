import { PitchDeckAgent } from '../pitch-deck.agent.js';
import type { AgentContext } from '../../types.js';

describe('PitchDeckAgent', () => {
  let agent: PitchDeckAgent;
  let mockCtx: AgentContext;

  beforeEach(() => {
    agent = new PitchDeckAgent();
    mockCtx = {
      llm: {
        enabled: false,
        complete: async () => 'mock',
        json: async () => ({ ok: false, error: 'Disabled' }),
      },
    };
  });

  it('should generate exactly 12 slides for pitch deck', async () => {
    const deck = await agent.run(
      { startupName: 'HealthAI', idea: 'Telemedicine co-pilot' },
      mockCtx,
    );

    expect(deck).toBeDefined();
    expect(deck.startupName).toBe('HealthAI');
    expect(deck.slides).toHaveLength(12);
    expect(deck.slides[0].title).toBe('HealthAI');
    expect(deck.slides[1].title).toBe('The Problem');
  });

  it('should include slide bullet points', async () => {
    const deck = await agent.run(
      { startupName: 'HealthAI', idea: 'Telemedicine co-pilot' },
      mockCtx,
    );

    deck.slides.forEach((slide) => {
      expect(slide.number).toBeGreaterThanOrEqual(1);
      expect(slide.number).toBeLessThanOrEqual(12);
      expect(slide.bullets.length).toBeGreaterThan(0);
    });
  });
});
