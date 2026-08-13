import { Body, Controller, Param, Post } from '@nestjs/common';
import { AgentsService } from '../../agents/agents.service.js';
import type { PitchDeckInput, PitchDeckResult } from '@startup-os/agents';

@Controller('startups')
export class DeckController {
  constructor(private readonly agents: AgentsService) {}

  @Post(':id/deck')
  generateDeck(
    @Param('id') id: string,
    @Body() body: Partial<PitchDeckInput>,
  ): Promise<PitchDeckResult> {
    const input: PitchDeckInput = {
      startupName: body.startupName || 'Startup OS',
      idea: body.idea || 'AI Operating System for Startups',
      targetMarket: body.targetMarket,
      askAmount: body.askAmount,
    };

    return this.agents.orchestrator.run<PitchDeckInput, PitchDeckResult>(
      'pitch-deck',
      input,
      this.agents.context(),
    );
  }
}
