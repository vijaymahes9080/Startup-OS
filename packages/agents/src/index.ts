import { LlmClient, type LlmConfig } from './llm.js';
import { createDefaultOrchestrator } from './agents/index.js';

export { LlmClient, createDefaultOrchestrator };
export type { LlmConfig, ChatMessage, JsonLlmResult } from './llm.js';
export type { Agent, AgentContext } from './types.js';
export type { Orchestrator } from './orchestrator.js';

export function createLlmClient(config: LlmConfig): LlmClient {
  return new LlmClient(config);
}
