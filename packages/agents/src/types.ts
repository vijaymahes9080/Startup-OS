import type { LlmClient } from './llm.js';
import type { Startup } from '@startup-os/shared';

export interface AgentContext {
  llm: LlmClient;
  startup?: Partial<Startup> & { idea?: string };
  log?: (msg: string) => void;
}

export interface Agent<Input = unknown, Output = unknown> {
  readonly name: string;
  run(input: Input, ctx: AgentContext): Promise<Output>;
}
