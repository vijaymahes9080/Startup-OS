import { Module } from '@nestjs/common';
import { StartupsController } from './startups.controller.js';
import { StartupsService } from './startups.service.js';
import { AuthModule } from '../auth/auth.module.js';
import { AgentsModule } from '../../agents/agents.module.js';

@Module({
  imports: [AuthModule, AgentsModule],
  controllers: [StartupsController],
  providers: [StartupsService],
})
export class StartupsModule {}
