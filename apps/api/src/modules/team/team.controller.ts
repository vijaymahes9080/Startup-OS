import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import type { CreateTeamMemberInput, TeamMember } from '@startup-os/shared';
import { JwtAuthGuard } from '../../common/jwt-auth.guard.js';
import { CurrentUser, type AuthUser } from '../../common/current-user.decorator.js';
import { TeamService } from './team.service.js';

@Controller('team')
@UseGuards(JwtAuthGuard)
export class TeamController {
  constructor(private readonly team: TeamService) {}

  @Get(':startupId/members')
  list(@Param('startupId') startupId: string, @CurrentUser() user: AuthUser): Promise<TeamMember[]> {
    return this.team.list(startupId, user.id);
  }

  @Post('members')
  create(@Body() input: CreateTeamMemberInput, @CurrentUser() user: AuthUser): Promise<TeamMember> {
    return this.team.create(input, user.id);
  }
}
