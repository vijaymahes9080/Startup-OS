import { Module } from '@nestjs/common';
import { IntelligenceController } from './intelligence.controller.js';
import { AgentsModule } from '../../agents/agents.module.js';

@Module({
  imports: [AgentsModule],
  controllers: [IntelligenceController],
})
export class IntelligenceModule {}
