import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../common/prisma.service.js';
import type { CreateTeamMemberInput, TeamMember, TeamRole } from '@startup-os/shared';

@Injectable()
export class TeamService {
  constructor(private readonly prisma: PrismaService) {}

  async list(startupId: string, ownerId: string): Promise<TeamMember[]> {
    await this.assertOwned(startupId, ownerId);
    const rows = await this.prisma.teamMember.findMany({ where: { startupId } });
    return rows.map((row) => ({ ...row, role: row.role as TeamRole, joinedAt: row.joinedAt.toISOString() }));
  }

  async create(input: CreateTeamMemberInput, ownerId: string): Promise<TeamMember> {
    await this.assertOwned(input.startupId, ownerId);
    const row = await this.prisma.teamMember.create({
      data: {
        startupId: input.startupId,
        name: input.name,
        role: input.role,
        email: input.email,
      },
    });
    return {
      ...row,
      role: row.role as TeamRole,
      joinedAt: row.joinedAt.toISOString(),
    };
  }

  private async assertOwned(startupId: string, ownerId: string): Promise<void> {
    const startup = await this.prisma.startup.findFirst({
      where: { id: startupId, ownerId },
    });
    if (!startup) {
      throw new NotFoundException('Startup not found');
    }
  }
}
