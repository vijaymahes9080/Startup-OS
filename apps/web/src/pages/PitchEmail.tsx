import { useState } from 'react';
import { useStartup } from '@/lib/startup';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/components/ui/toast';
import { Check, Copy, Mail, Send, Sparkles } from 'lucide-react';

export function PitchEmail() {
  const { current } = useStartup();
  const [tone, setTone] = useState<'formal' | 'conversational' | 'bold'>('conversational');
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const startupName = current?.name ?? 'Startup OS';
  const ideaText = current?.idea?.text ?? 'AI-powered operating system for startup founders';

  const generateSubject = () => {
    switch (tone) {
      case 'formal':
        return `Investment Opportunity: ${startupName} — Pre-Seed Round`;
      case 'bold':
        return `Reinventing how founders build startups — ${startupName}`;
      default:
        return `Quick question about ${startupName} & investor syndicate`;
    }
  };

  const generateBody = () => {
    switch (tone) {
      case 'formal':
        return `Dear Investor,

I am writing to introduce ${startupName}, an automated startup operating platform.

${ideaText}

We have reached $15k MRR with 500+ active founder workspaces growing at 35% MoM. We are currently raising a $1.5M Seed round to expand our AI agent infrastructure.

I would welcome 15 minutes next week to share our deck and roadmap.

Best regards,
Founder, ${startupName}`;
      case 'bold':
        return `Hi there,

Most startups fail because founders spend 80% of their time on static spreadsheets instead of building.

We built ${startupName} to fix this. It's the AI co-founder that validates ideas, analyzes competitors, and projects 12-month financials automatically.

Traction: 500+ workspaces, $15k MRR, 35% MoM growth.

Raising $1.5M Seed to scale. Let me know if you have 10 mins this Thursday for a quick demo.

Cheers,
Founding Team @ ${startupName}`;
      default:
        return `Hi [Investor Name],

Wanted to share a quick update on ${startupName}. We've built an AI-powered workspace that guides founders from idea to Series A.

Summary of our current traction:
• Concept: ${ideaText}
• Workspace metrics: 500+ active founders, 35% MoM growth
• Financials: $15k MRR with 78% gross margin

We're opening our $1.5M Seed round and would love to get your thoughts on our approach.

Do you have 15 mins for a brief intro call next Tuesday or Wednesday?

Best,
Founder, ${startupName}`;
    }
  };

  const subject = generateSubject();
  const body = generateBody();

  function copyToClipboard() {
    navigator.clipboard.writeText(`Subject: ${subject}\n\n${body}`);
    setCopied(true);
    toast({
      title: 'Email Copied!',
      description: 'Subject and body copied to clipboard',
      type: 'success',
    });
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
            Cold Pitch Email Generator
          </h1>
          <Badge variant="outline" className="border-violet-500/40 bg-violet-500/10 text-violet-300 text-xs">
            <Mail className="h-3 w-3 mr-1" />
            Outreach AI
          </Badge>
        </div>
        <p className="text-xs text-muted-foreground">
          Tailored investor outreach emails generated from {startupName}'s real metrics.
        </p>
      </div>

      {/* Tone Selector */}
      <Card className="glass-card">
        <CardHeader className="pb-3 border-b border-border/40">
          <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-violet-400" />
            Outreach Tone & Persona
          </CardTitle>
        </CardHeader>
        <CardContent className="pt-4 flex items-center gap-3">
          {(['conversational', 'formal', 'bold'] as const).map((t) => (
            <Button
              key={t}
              variant={tone === t ? 'default' : 'outline'}
              size="sm"
              onClick={() => setTone(t)}
              className={
                tone === t
                  ? 'bg-violet-600 text-white text-xs capitalize'
                  : 'border-border/60 text-xs capitalize hover:bg-violet-500/10'
              }
            >
              {t}
            </Button>
          ))}
        </CardContent>
      </Card>

      {/* Email Preview Box */}
      <Card className="glass-card border-violet-500/30">
        <CardHeader className="pb-3 border-b border-border/40 flex flex-row items-center justify-between">
          <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
            <Send className="h-4 w-4 text-indigo-400" />
            Generated Outreach Draft
          </CardTitle>
          <Button
            size="sm"
            onClick={copyToClipboard}
            className="bg-violet-600 text-white text-xs hover:bg-violet-500 shadow-md shadow-violet-500/20"
          >
            {copied ? <Check className="h-3.5 w-3.5 mr-1" /> : <Copy className="h-3.5 w-3.5 mr-1" />}
            {copied ? 'Copied' : 'Copy Email'}
          </Button>
        </CardHeader>
        <CardContent className="pt-4 space-y-4 font-mono text-xs">
          <div className="p-3 rounded-lg bg-background/50 border border-border/40">
            <span className="text-muted-foreground font-semibold">Subject: </span>
            <span className="text-violet-300 font-bold">{subject}</span>
          </div>
          <div className="p-4 rounded-lg bg-background/50 border border-border/40 whitespace-pre-wrap leading-relaxed text-foreground/90">
            {body}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
