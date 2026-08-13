import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
import type {
  CompetitorIntelligenceResult,
  FinancialForecastResult,
  HealthScore,
  IdeaValidationResult,
} from '@startup-os/shared';
import { JwtAuthGuard } from '../../common/jwt-auth.guard.js';
import { CurrentUser, type AuthUser } from '../../common/current-user.decorator.js';
import { StartupsService } from './startups.service.js';
import {
  AnalyzeCompetitorsDto,
  CreateStartupDto,
  SaveFinanceDto,
  SaveIdeaDto,
} from './startups.dto.js';

@Controller('startups')
@UseGuards(JwtAuthGuard)
export class StartupsController {
  constructor(private readonly startups: StartupsService) {}

  @Post()
  create(@CurrentUser() user: AuthUser, @Body() dto: CreateStartupDto) {
    return this.startups.create(user.id, dto.name);
  }

  @Get()
  list(@CurrentUser() user: AuthUser) {
    return this.startups.list(user.id);
  }

  @Get(':id')
  get(@Param('id') id: string, @CurrentUser() user: AuthUser) {
    return this.startups.get(id, user.id);
  }

  @Put(':id/idea')
  saveIdea(
    @Param('id') id: string,
    @CurrentUser() user: AuthUser,
    @Body() dto: SaveIdeaDto,
  ): Promise<IdeaValidationResult> {
    return this.startups.saveIdea(id, user.id, dto.idea);
  }

  @Put(':id/finance')
  saveFinance(
    @Param('id') id: string,
    @CurrentUser() user: AuthUser,
    @Body() dto: SaveFinanceDto,
  ): Promise<FinancialForecastResult> {
    return this.startups.saveFinance(id, user.id, dto);
  }

  @Post(':id/competitor/analyze')
  analyzeCompetitors(
    @Param('id') id: string,
    @CurrentUser() user: AuthUser,
    @Body() dto: AnalyzeCompetitorsDto,
  ): Promise<CompetitorIntelligenceResult> {
    return this.startups.analyzeCompetitors(id, user.id, dto.idea);
  }

  @Get(':id/health')
  health(@Param('id') id: string, @CurrentUser() user: AuthUser): Promise<HealthScore> {
    return this.startups.health(id, user.id);
  }
}
