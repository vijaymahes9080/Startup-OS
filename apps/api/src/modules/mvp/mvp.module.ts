import { Module } from '@nestjs/common';
import { MvpController } from './mvp.controller.js';
import { AgentsModule } from '../../agents/agents.module.js';

@Module({
  imports: [AgentsModule],
  controllers: [MvpController],
})
export class MvpModule {}
