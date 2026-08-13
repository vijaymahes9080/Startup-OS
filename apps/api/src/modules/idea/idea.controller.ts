import { Body, Controller, Post } from '@nestjs/common';
import type { IdeaInput, IdeaValidationResult } from '@startup-os/shared';
import { AgentsService } from '../../agents/agents.service.js';

@Controller('idea')
export class IdeaController {
  constructor(private readonly agents: AgentsService) {}

  @Post('validate')
  validate(@Body() input: IdeaInput): Promise<IdeaValidationResult> {
    return this.agents.orchestrator.run<IdeaInput, IdeaValidationResult>(
      'idea',
      input,
      this.agents.context(),
    );
  }
}
