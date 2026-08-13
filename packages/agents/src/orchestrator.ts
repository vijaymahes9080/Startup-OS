import type { Agent, AgentContext } from './types.js';

export class Orchestrator {
  private readonly agents = new Map<string, Agent>();

  register(agent: Agent): void {
    this.agents.set(agent.name, agent);
  }

  has(name: string): boolean {
    return this.agents.has(name);
  }

  async run<Input, Output>(name: string, input: Input, ctx: AgentContext): Promise<Output> {
    const agent = this.agents.get(name);
    if (!agent) {
      throw new Error(`Unknown agent: "${name}". Registered: ${[...this.agents.keys()].join(', ')}`);
    }
    return agent.run(input, ctx) as Promise<Output>;
  }
}
