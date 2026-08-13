import { Module } from '@nestjs/common';
import { CompetitorController } from './competitor.controller.js';
import { AgentsModule } from '../../agents/agents.module.js';

@Module({
  imports: [AgentsModule],
  controllers: [CompetitorController],
})
export class CompetitorModule {}
