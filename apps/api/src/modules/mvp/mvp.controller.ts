import { Body, Controller, Post } from '@nestjs/common';
import type { MvpInput, MvpPlan } from '@startup-os/shared';
import { AgentsService } from '../../agents/agents.service.js';

@Controller('mvp')
export class MvpController {
  constructor(private readonly agents: AgentsService) {}

  @Post('plan')
  plan(@Body() input: MvpInput): Promise<MvpPlan> {
    return this.agents.orchestrator.run<MvpInput, MvpPlan>(
      'mvp',
      input,
      this.agents.context(),
    );
  }
}
