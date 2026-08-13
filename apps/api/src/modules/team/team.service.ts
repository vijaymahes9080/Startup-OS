import { Injectable } from '@nestjs/common';
import type { CreateTeamMemberInput, TeamMember } from '@startup-os/shared';

@Injectable()
export class TeamService {
  private readonly members: TeamMember[] = [];

  list(startupId: string): TeamMember[] {
    return this.members.filter((m) => m.startupId === startupId);
  }

  create(input: CreateTeamMemberInput): TeamMember {
    const member: TeamMember = {
      id: `member_${this.members.length + 1}`,
      startupId: input.startupId,
      name: input.name,
      role: input.role,
      email: input.email,
      joinedAt: new Date().toISOString(),
    };
    this.members.push(member);
    return member;
  }
}
