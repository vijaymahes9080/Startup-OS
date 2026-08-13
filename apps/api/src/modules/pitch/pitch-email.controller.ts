import { Body, Controller, Param, Post } from '@nestjs/common';
import { AgentsService } from '../../agents/agents.service.js';
import type { PitchEmailInput, PitchEmailResult } from '@startup-os/agents';

@Controller('startups')
export class PitchEmailController {
  constructor(private readonly agents: AgentsService) {}

  @Post(':id/pitch-email')
  generateEmail(
    @Param('id') id: string,
    @Body() body: Partial<PitchEmailInput>,
  ): Promise<PitchEmailResult> {
    const input: PitchEmailInput = {
      startupName: body.startupName || 'Startup OS',
      idea: body.idea || 'AI Operating System for Startups',
      tone: body.tone || 'conversational',
      targetInvestor: body.targetInvestor,
    };

    return this.agents.orchestrator.run<PitchEmailInput, PitchEmailResult>(
      'pitch-email',
      input,
      this.agents.context(),
    );
  }
}
