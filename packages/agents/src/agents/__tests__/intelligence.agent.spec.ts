import { IntelligenceAgent } from '../intelligence.agent.js';
import type { AgentContext } from '../../types.js';

describe('IntelligenceAgent', () => {
  let agent: IntelligenceAgent;
  let mockCtx: AgentContext;

  beforeEach(() => {
    agent = new IntelligenceAgent();
    mockCtx = {
      llm: {
        enabled: false,
        complete: async () => 'mock',
        json: async () => ({ ok: false, error: 'Disabled' }),
      },
      startup: {
        idea: 'Autonomous agent platform',
        stage: 'MVP',
      },
    };
  });

  it('should have name intelligence', () => {
    expect(agent.name).toBe('intelligence');
  });

  it('should calculate 7 health dimensions and overall average score', async () => {
    const score = await agent.run({ startupId: 'test-123' }, mockCtx);

    expect(score).toBeDefined();
    expect(score.overall).toBeGreaterThanOrEqual(0);
    expect(score.overall).toBeLessThanOrEqual(100);
    expect(Object.keys(score.dimensions)).toHaveLength(7);
    expect(score.nextBestAction).toBeDefined();
  });

  it('should generate next best action based on weakest dimension', async () => {
    const score = await agent.run({ startupId: 'test-123' }, mockCtx);
    expect(typeof score.nextBestAction).toBe('string');
    expect(score.nextBestAction.length).toBeGreaterThan(10);
  });
});
