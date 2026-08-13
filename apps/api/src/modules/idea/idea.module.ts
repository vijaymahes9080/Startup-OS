import { Module } from '@nestjs/common';
import { IdeaController } from './idea.controller.js';
import { AgentsModule } from '../../agents/agents.module.js';

@Module({
  imports: [AgentsModule],
  controllers: [IdeaController],
})
export class IdeaModule {}
