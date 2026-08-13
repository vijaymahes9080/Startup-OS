import { Body, Controller, Post } from '@nestjs/common';
import type { CompetitorInput, CompetitorIntelligenceResult } from '@startup-os/shared';
import { AgentsService } from '../../agents/agents.service.js';

@Controller('competitor')
export class CompetitorController {
  constructor(private readonly agents: AgentsService) {}

  @Post('analyze')
  analyze(@Body() input: CompetitorInput): Promise<CompetitorIntelligenceResult> {
    return this.agents.orchestrator.run<CompetitorInput, CompetitorIntelligenceResult>(
      'competitor',
      input,
      this.agents.context(),
    );
  }
}
