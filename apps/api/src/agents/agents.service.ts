import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {
  createLlmClient,
  createDefaultOrchestrator,
  type LlmClient,
  type Orchestrator,
  type AgentContext,
} from '@startup-os/agents';
import type { Startup } from '@startup-os/shared';

@Injectable()
export class AgentsService {
  private readonly logger = new Logger(AgentsService.name);
  readonly llm: LlmClient;
  readonly orchestrator: Orchestrator;

  constructor(config: ConfigService) {
    this.llm = createLlmClient({
      provider: config.get<'openai' | 'local'>('LLM_PROVIDER', 'local'),
      apiKey: config.get<string>('LLM_API_KEY', ''),
      baseUrl: config.get<string>('LLM_BASE_URL', 'http://localhost:11434/v1'),
      model: config.get<string>('LLM_MODEL', 'qwen2.5:7b'),
    });
    this.orchestrator = createDefaultOrchestrator();
    if (!this.llm.enabled) {
      this.logger.warn('LLM not configured — agents will return mock data');
    }
  }

  context(startup?: Partial<Startup> & { idea?: string }): AgentContext {
    return {
      llm: this.llm,
      startup,
      log: (msg: string) => this.logger.log(msg),
    };
  }
}
