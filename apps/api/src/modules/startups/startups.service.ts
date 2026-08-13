import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../common/prisma.service.js';
import { AgentsService } from '../../agents/agents.service.js';
import type {
  CompetitorIntelligenceResult,
  FinanceInput,
  FinancialForecastResult,
  HealthScore,
  IdeaValidationResult,
} from '@startup-os/shared';

@Injectable()
export class StartupsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly agents: AgentsService,
  ) {}

  async create(ownerId: string, name: string) {
    return this.prisma.startup.create({ data: { name, ownerId } });
  }

  async list(ownerId: string) {
    return this.prisma.startup.findMany({
      where: { ownerId },
      orderBy: { updatedAt: 'desc' },
      include: {
        idea: true,
        _count: { select: { team: true, competitors: true, finances: true } },
      },
    });
  }

  async get(startupId: string, ownerId: string) {
    await this.getOwned(startupId, ownerId);
    return this.prisma.startup.findUnique({
      where: { id: startupId },
      include: {
        idea: true,
        competitors: true,
        team: true,
        finances: { orderBy: { updatedAt: 'desc' }, take: 1 },
        activities: { orderBy: { createdAt: 'desc' }, take: 10 },
      },
    });
  }

  async saveIdea(
    startupId: string,
    ownerId: string,
    idea: string,
  ): Promise<IdeaValidationResult> {
    const startup = await this.getOwned(startupId, ownerId);
    const result = await this.agents.orchestrator.run<{ idea: string }, IdeaValidationResult>(
      'idea',
      { idea },
      this.agents.context({ idea }),
    );
    await this.prisma.idea.upsert({
      where: { startupId },
      create: { startupId, text: idea, result: JSON.stringify(result) },
      update: { text: idea, result: JSON.stringify(result) },
    });
    await this.log(startup.id, 'idea_validated', idea);
    return result;
  }

  async saveFinance(
    startupId: string,
    ownerId: string,
    input: FinanceInput,
  ): Promise<FinancialForecastResult> {
    const startup = await this.getOwned(startupId, ownerId);
    const result = await this.agents.orchestrator.run<FinanceInput, FinancialForecastResult>(
      'finance',
      input,
      this.agents.context(),
    );
    await this.prisma.finance.create({
      data: { startupId, input: JSON.stringify(input), result: JSON.stringify(result) },
    });
    await this.log(startup.id, 'finance_forecasted', `MRR ${result.scenarios[1].mrr}`);
    return result;
  }

  async analyzeCompetitors(
    startupId: string,
    ownerId: string,
    idea: string,
  ): Promise<CompetitorIntelligenceResult> {
    const startup = await this.getOwned(startupId, ownerId);
    const result = await this.agents.orchestrator.run<{ idea: string }, CompetitorIntelligenceResult>(
      'competitor',
      { idea },
      this.agents.context({ idea }),
    );
    await this.prisma.$transaction([
      this.prisma.competitor.deleteMany({ where: { startupId } }),
      this.prisma.competitor.createMany({
        data: result.competitors.map((c) => ({
          startupId,
          name: c.name,
          pricing: c.pricing,
          features: c.features,
          target: c.target,
          weakness: c.weakness,
        })),
      }),
    ]);
    await this.log(startup.id, 'competitors_analyzed', `${result.competitors.length} found`);
    return result;
  }

  async health(startupId: string, ownerId: string): Promise<HealthScore> {
    const startup = await this.getOwned(startupId, ownerId);
    const full = await this.prisma.startup.findUnique({
      where: { id: startup.id },
      include: { idea: true, team: true, finances: { orderBy: { updatedAt: 'desc' } } },
    });
    const result = await this.agents.orchestrator.run<{ startupId: string }, HealthScore>(
      'intelligence',
      { startupId },
      this.agents.context({ idea: full?.idea?.text }),
    );
    await this.log(startup.id, 'health_computed', `Score ${result.overall}/100`);
    return result;
  }

  private async getOwned(startupId: string, ownerId: string) {
    const startup = await this.prisma.startup.findFirst({
      where: { id: startupId, ownerId },
    });
    if (!startup) {
      throw new NotFoundException('Startup not found');
    }
    return startup;
  }

  private log(startupId: string, action: string, detail?: string): Promise<void> {
    return this.prisma.activity
      .create({ data: { startupId, action, detail } })
      .then(() => undefined);
  }
}
