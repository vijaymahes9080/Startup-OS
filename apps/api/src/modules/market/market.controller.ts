import { Body, Controller, Param, Post } from '@nestjs/common';
import { AgentsService } from '../../agents/agents.service.js';
import type { MarketResearchInput, MarketResearchResult } from '@startup-os/agents';

@Controller('startups')
export class MarketController {
  constructor(private readonly agents: AgentsService) {}

  @Post(':id/market')
  analyzeMarket(
    @Param('id') id: string,
    @Body() body: Partial<MarketResearchInput>,
  ): Promise<MarketResearchResult> {
    const input: MarketResearchInput = {
      idea: body.idea || 'Startup Workspace Platform',
      industry: body.industry,
      geography: body.geography,
    };

    return this.agents.orchestrator.run<MarketResearchInput, MarketResearchResult>(
      'market-research',
      input,
      this.agents.context(),
    );
  }
}
