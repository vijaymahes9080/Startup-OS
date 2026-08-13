import { useEffect, useState } from 'react';
import type { CreateTeamMemberInput, TeamMember } from '@startup-os/shared';
import { api } from '@/lib/utils';
import { useStartup } from '@/lib/startup';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';

export function Team() {
  const { current } = useStartup();
  const startupId = current?.id ?? '';
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [form, setForm] = useState<CreateTeamMemberInput>({
    startupId,
    name: '',
    role: 'other',
    email: '',
  });
  const [error, setError] = useState('');

  async function load(): Promise<void> {
    if (!startupId) return;
    try {
      setMembers(await api<TeamMember[]>(`/team/${startupId}/members`));
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    }
  }

  useEffect(() => {
    void load();
  }, [startupId]);

  async function add(): Promise<void> {
    if (!form.name.trim() || !form.email.trim()) return;
    try {
      await api<TeamMember>('/team/members', { body: { ...form, startupId } });
      setForm({ startupId, name: '', role: 'other', email: '' });
      await load();
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Team Management</h1>
        <p className="text-sm text-muted-foreground">
          Members, roles, and tasks for your startup workspace.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Add team member</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-2">
            <Label>Name</Label>
            <Input
              placeholder="Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label>Role</Label>
            <select
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              value={form.role}
              onChange={(e) =>
                setForm({ ...form, role: e.target.value as CreateTeamMemberInput['role'] })
              }
            >
              <option value="founder">Founder</option>
              <option value="cto">CTO</option>
              <option value="designer">Designer</option>
              <option value="marketing">Marketing</option>
              <option value="advisor">Advisor</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div className="space-y-2">
            <Label>Email</Label>
            <Input
              placeholder="Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>
          <div className="flex items-end">
            <Button onClick={add} disabled={!form.name.trim() || !form.email.trim()}>
              Add member
            </Button>
          </div>
        </CardContent>
      </Card>

      {error ? <p className="text-sm text-destructive">{error}</p> : null}

      <Card>
        <CardHeader>
          <CardTitle>Members</CardTitle>
        </CardHeader>
        <CardContent>
          {members.length === 0 ? (
            <p className="text-sm text-muted-foreground">No members yet. Add your first teammate.</p>
          ) : (
            <div className="space-y-2">
              {members.map((m) => (
                <div
                  key={m.id}
                  className="flex items-center justify-between rounded-md border px-3 py-2 text-sm"
                >
                  <div>
                    <p className="font-medium">{m.name}</p>
                    <p className="text-xs text-muted-foreground">{m.email}</p>
                  </div>
                  <Badge variant="secondary">{m.role}</Badge>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
