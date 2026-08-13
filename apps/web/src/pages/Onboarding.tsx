import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/components/ui/toast';
import { ArrowRight, Check, Compass, Handshake, Rocket, Sparkles, Users } from 'lucide-react';

const STAGES = ['Idea', 'Validation', 'MVP', 'Launch', 'Funding'];

export function Onboarding() {
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [idea, setIdea] = useState('');
  const [stage, setStage] = useState('Idea');
  const [inviteEmail, setInviteEmail] = useState('');
  const { toast } = useToast();
  const navigate = useNavigate();

  function finish() {
    toast({
      title: 'Workspace Initialized! 🎉',
      description: `Welcome to Startup OS for ${name || 'your startup'}`,
      type: 'success',
    });
    navigate('/');
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-background animate-fade-in">
      <Card className="glass-card max-w-xl w-full border-violet-500/30 shadow-2xl">
        <CardHeader className="text-center pb-4 border-b border-border/40">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white mb-3 shadow-lg shadow-violet-500/30">
            <Handshake className="h-6 w-6" />
          </div>
          <CardTitle className="text-2xl font-bold tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
            Welcome to Startup OS
          </CardTitle>
          <CardDescription className="text-xs text-muted-foreground">
            Step {step} of 4 · Configure your founder intelligence workspace
          </CardDescription>

          {/* Progress Indicators */}
          <div className="flex items-center justify-center gap-2 pt-4">
            {[1, 2, 3, 4].map((s) => (
              <div
                key={s}
                className={`h-1.5 rounded-full transition-all ${
                  s === step ? 'w-8 bg-violet-500' : s < step ? 'w-4 bg-violet-800' : 'w-4 bg-muted/60'
                }`}
              />
            ))}
          </div>
        </CardHeader>

        <CardContent className="pt-6 space-y-6">
          {step === 1 && (
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">Startup / Project Name</label>
                <Input
                  placeholder="e.g. Acme AI, HealthFlow, NextStack..."
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="bg-background/50 border-border/60 text-xs focus:border-violet-500"
                />
              </div>
              <Button
                onClick={() => setStep(2)}
                disabled={!name.trim()}
                className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-xs shadow-md shadow-violet-500/20"
              >
                Continue <ArrowRight className="h-3.5 w-3.5 ml-1.5" />
              </Button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">Describe your startup concept</label>
                <Textarea
                  placeholder="What problem are you solving? Who are your target customers?"
                  value={idea}
                  onChange={(e) => setIdea(e.target.value)}
                  className="min-h-24 bg-background/50 border-border/60 text-xs focus:border-violet-500"
                />
              </div>
              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setStep(1)} className="w-1/3 text-xs">
                  Back
                </Button>
                <Button
                  onClick={() => setStep(3)}
                  disabled={!idea.trim()}
                  className="w-2/3 bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-xs"
                >
                  Continue <ArrowRight className="h-3.5 w-3.5 ml-1.5" />
                </Button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <label className="text-xs font-semibold text-foreground">Select your current stage</label>
              <div className="grid gap-2">
                {STAGES.map((s) => (
                  <button
                    key={s}
                    onClick={() => setStage(s)}
                    className={`flex items-center justify-between rounded-lg p-3 text-xs border transition-all ${
                      stage === s
                        ? 'border-violet-500 bg-violet-500/10 text-violet-300 font-semibold'
                        : 'border-border/40 bg-background/30 text-muted-foreground hover:bg-background/80'
                    }`}
                  >
                    <span className="capitalize">{s} Stage</span>
                    {stage === s && <Check className="h-4 w-4 text-violet-400" />}
                  </button>
                ))}
              </div>
              <div className="flex gap-3 pt-2">
                <Button variant="outline" onClick={() => setStep(2)} className="w-1/3 text-xs">
                  Back
                </Button>
                <Button
                  onClick={() => setStep(4)}
                  className="w-2/3 bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-xs"
                >
                  Continue <ArrowRight className="h-3.5 w-3.5 ml-1.5" />
                </Button>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-foreground">Invite a Co-Founder or Team Member (Optional)</label>
                <Input
                  placeholder="cofounder@startup.com"
                  type="email"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                  className="bg-background/50 border-border/60 text-xs focus:border-violet-500"
                />
              </div>
              <div className="p-4 rounded-xl bg-violet-500/10 border border-violet-500/30 space-y-1 text-xs">
                <p className="font-semibold text-violet-300 flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-amber-400" />
                  Ready to compute your first Health Score!
                </p>
                <p className="text-muted-foreground">
                  Startup OS will automatically analyze {name || 'your startup'} upon entering workspace.
                </p>
              </div>
              <Button
                onClick={finish}
                className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-xs font-bold shadow-lg shadow-violet-500/30"
              >
                Launch Workspace 🚀
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
