import { IdeaAgent } from '../idea.agent.js';
import type { AgentContext } from '../../types.js';

describe('IdeaAgent', () => {
  let agent: IdeaAgent;
  let mockCtx: AgentContext;

  beforeEach(() => {
    agent = new IdeaAgent();
    mockCtx = {
      llm: {
        enabled: false,
        complete: async () => 'mock',
        json: async () => ({ ok: false, error: 'Disabled' }),
      },
    };
  });

  it('should have the correct agent name', () => {
    expect(agent.name).toBe('idea');
  });

  it('should validate an idea in offline/mock mode', async () => {
    const result = await agent.run(
      { idea: 'AI platform for rural healthcare' },
      mockCtx,
    );

    expect(result).toBeDefined();
    expect(result.ideaScore).toBeGreaterThanOrEqual(0);
    expect(result.ideaScore).toBeLessThanOrEqual(100);
    expect(result.missingEvidence.length).toBeGreaterThan(0);
    expect(result.targetCustomers).toContain('Rural healthcare providers');
  });

  it('should return default fallback score when idea is empty', async () => {
    const result = await agent.run({ idea: '' }, mockCtx);
    expect(result).toBeDefined();
    expect(result.ideaScore).toBe(50);
  });
});
