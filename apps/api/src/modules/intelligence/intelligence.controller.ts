import { Body, Controller, Post } from '@nestjs/common';
import type { HealthScore, IntelligenceInput } from '@startup-os/shared';
import { AgentsService } from '../../agents/agents.service.js';

@Controller('intelligence')
export class IntelligenceController {
  constructor(private readonly agents: AgentsService) {}

  @Post('health')
  health(@Body() input: IntelligenceInput): Promise<HealthScore> {
    return this.agents.orchestrator.run<IntelligenceInput, HealthScore>(
      'intelligence',
      input,
      this.agents.context(),
    );
  }
}
