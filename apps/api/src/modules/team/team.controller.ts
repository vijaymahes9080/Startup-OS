import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import type { CreateTeamMemberInput, TeamMember } from '@startup-os/shared';
import { TeamService } from './team.service.js';

@Controller('team')
export class TeamController {
  constructor(private readonly team: TeamService) {}

  @Get(':startupId/members')
  list(@Param('startupId') startupId: string): TeamMember[] {
    return this.team.list(startupId);
  }

  @Post('members')
  create(@Body() input: CreateTeamMemberInput): TeamMember {
    return this.team.create(input);
  }
}
