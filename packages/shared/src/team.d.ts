export type TeamRole = 'founder' | 'cto' | 'designer' | 'marketing' | 'advisor' | 'other';
export interface TeamMember {
    id: string;
    startupId: string;
    name: string;
    role: TeamRole;
    email: string;
    joinedAt: string;
}
export interface TeamTask {
    id: string;
    startupId: string;
    title: string;
    assigneeId: string | null;
    deadline: string | null;
    status: 'todo' | 'in_progress' | 'done';
}
export interface CreateTeamMemberInput {
    startupId: string;
    name: string;
    role: TeamRole;
    email: string;
}
