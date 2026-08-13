import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AgentsModule } from './agents/agents.module.js';
import { HealthModule } from './modules/health/health.module.js';
import { IdeaModule } from './modules/idea/idea.module.js';
import { CompetitorModule } from './modules/competitor/competitor.module.js';
import { MvpModule } from './modules/mvp/mvp.module.js';
import { FinanceModule } from './modules/finance/finance.module.js';
import { IntelligenceModule } from './modules/intelligence/intelligence.module.js';
import { TeamModule } from './modules/team/team.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    AgentsModule,
    HealthModule,
    IdeaModule,
    CompetitorModule,
    MvpModule,
    FinanceModule,
    IntelligenceModule,
    TeamModule,
  ],
})
export class AppModule {}
