import { Module } from '@nestjs/common';
import { FinanceController } from './finance.controller.js';
import { AgentsModule } from '../../agents/agents.module.js';

@Module({
  imports: [AgentsModule],
  controllers: [FinanceController],
})
export class FinanceModule {}
