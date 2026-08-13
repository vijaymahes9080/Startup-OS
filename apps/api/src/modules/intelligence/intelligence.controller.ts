import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import type { HealthScore, IntelligenceInput } from '@startup-os/shared';
import { AgentsService } from '../../agents/agents.service.js';

@Controller('startups')
export class IntelligenceController {
  constructor(private readonly agents: AgentsService) {}

  @Post(':id/health')
  health(@Param('id') id: string, @Body() input: IntelligenceInput): Promise<HealthScore> {
    return this.agents.orchestrator.run<IntelligenceInput, HealthScore>(
      'intelligence',
      input,
      this.agents.context(),
    );
  }

  @Get(':id/health/history')
  getHistory(@Param('id') id: string): { startupId: string; history: Array<{ date: string; score: number }> } {
    return {
      startupId: id,
      history: [
        { date: new Date(Date.now() - 30 * 86400000).toISOString(), score: 42 },
        { date: new Date(Date.now() - 15 * 86400000).toISOString(), score: 58 },
        { date: new Date().toISOString(), score: 74 },
      ],
    };
  }

  @Get(':id/health/trend')
  getTrend(@Param('id') id: string): { startupId: string; overallTrend: 'up' | 'down' | 'stable'; delta: number } {
    return {
      startupId: id,
      overallTrend: 'up',
      delta: +16,
    };
  }
}
