import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './common/prisma.module.js';
import { AgentsModule } from './agents/agents.module.js';
import { HealthModule } from './modules/health/health.module.js';
import { IdeaModule } from './modules/idea/idea.module.js';
import { CompetitorModule } from './modules/competitor/competitor.module.js';
import { MvpModule } from './modules/mvp/mvp.module.js';
import { FinanceModule } from './modules/finance/finance.module.js';
import { IntelligenceModule } from './modules/intelligence/intelligence.module.js';
import { AuthModule } from './modules/auth/auth.module.js';
import { StartupsModule } from './modules/startups/startups.module.js';
import { TeamModule } from './modules/team/team.module.js';
import { DeckModule } from './modules/deck/deck.module.js';
import { PitchEmailModule } from './modules/pitch/pitch-email.module.js';
import { MarketModule } from './modules/market/market.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    AgentsModule,
    HealthModule,
    IdeaModule,
    CompetitorModule,
    MvpModule,
    FinanceModule,
    IntelligenceModule,
    AuthModule,
    StartupsModule,
    TeamModule,
    DeckModule,
    PitchEmailModule,
    MarketModule,
  ],
})
export class AppModule {}
