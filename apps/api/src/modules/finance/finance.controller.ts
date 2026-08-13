import { Body, Controller, Post } from '@nestjs/common';
import type { FinanceInput, FinancialForecastResult } from '@startup-os/shared';
import { AgentsService } from '../../agents/agents.service.js';

@Controller('finance')
export class FinanceController {
  constructor(private readonly agents: AgentsService) {}

  @Post('forecast')
  forecast(@Body() input: FinanceInput): Promise<FinancialForecastResult> {
    return this.agents.orchestrator.run<FinanceInput, FinancialForecastResult>(
      'finance',
      input,
      this.agents.context(),
    );
  }
}
