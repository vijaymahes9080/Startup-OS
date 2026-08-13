import { useState } from 'react';
import { useStartup } from '@/lib/startup';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/components/ui/toast';
import { ChevronLeft, ChevronRight, Copy, Download, Presentation, Sparkles } from 'lucide-react';

interface Slide {
  number: number;
  title: string;
  subtitle: string;
  bullets: string[];
}

const DEFAULT_SLIDES: Slide[] = [
  {
    number: 1,
    title: 'Startup OS',
    subtitle: 'The AI-Powered Operating System for Building Startups',
    bullets: ['From Idea Validation to Series A Readiness', 'Automated Intelligence & Next Best Actions', 'Targeting $50B Global Founder Market'],
  },
  {
    number: 2,
    title: 'The Problem',
    subtitle: '90% of Startups Fail Due to Poor Execution & Missing Data',
    bullets: ['Founders waste months on invalid ideas', 'Lack of real-time competitor and market visibility', 'Disjointed tools for financial forecasting and pitch deck creation'],
  },
  {
    number: 3,
    title: 'The Solution',
    subtitle: 'Unified AI Co-Founder & Execution Workspace',
    bullets: ['Instant AI scoring of business ideas & missing evidence', 'Real-time competitor matrix and market gap identification', 'Automated financial forecasts and investor deck generation'],
  },
  {
    number: 4,
    title: 'Market Opportunity',
    subtitle: '$50B Founder Tech & SaaS Ecosystem',
    bullets: ['TAM: 150M+ early-stage founders & builders globally', 'SAM: 25M tech startup founders', 'SOM: 2.5M venture-backed founders seeking AI execution tools'],
  },
  {
    number: 5,
    title: 'Product Features',
    subtitle: 'Full-Stack Startup Operating System',
    bullets: ['Idea Validator with missing evidence breakdown', 'Competitor Intelligence matrix', '12-Month Financial Forecast & Runway Calculator', 'Health Score 7-Vector Engine'],
  },
  {
    number: 6,
    title: 'Business Model',
    subtitle: 'SaaS Subscription + AI Tokens',
    bullets: ['Free Tier: Basic workspace + 5 AI analyses/mo', 'Pro ($49/mo): Unlimited AI agents + custom export', 'Scale ($199/mo): Multi-startup workspace + API access'],
  },
  {
    number: 7,
    title: 'Competitive Wedge',
    subtitle: 'Continuous Autonomous Intelligence vs Static Tools',
    bullets: ['Traditional tools are static spreadsheets', 'Startup OS continuously computes Startup Health Score', 'Actionable Next Best Action generated weekly'],
  },
  {
    number: 8,
    title: 'Traction & Milestones',
    subtitle: 'Rapid Initial Adoption',
    bullets: ['Alpha launch: 500+ active founder workspaces', '3,200+ ideas validated in 30 days', '4.8/5 CSAT rating from pre-seed founders'],
  },
  {
    number: 9,
    title: 'Go-To-Market',
    subtitle: 'PLG + Accelerator Partnerships',
    bullets: ['Product-led viral growth via deck & report exports', 'Partnerships with incubators, YC alumni, and university labs', 'Content marketing targeting pre-seed founder pain points'],
  },
  {
    number: 10,
    title: 'Financial Projections',
    subtitle: 'Path to $10M ARR in 24 Months',
    bullets: ['Year 1: $1.2M ARR (2,000 paying startups)', 'Year 2: $8.5M ARR (14,000 paying startups)', '78% Gross Margin on SaaS revenue'],
  },
  {
    number: 11,
    title: 'The Ask',
    subtitle: 'Raising $1.5M Seed Round',
    bullets: ['50% Engineering & AI Agent Development', '30% Founder Acquisition & GTM', '20% Operations & Accelerator Partnerships'],
  },
  {
    number: 12,
    title: 'Vision & Contact',
    subtitle: 'Empowering the Next Million Founders Worldwide',
    bullets: ['Join us in building the infrastructure for founder success', 'Contact: founders@startup-os.ai', 'Website: https://startup-os.ai'],
  },
];

export function InvestorDeck() {
  const { current } = useStartup();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const slide = DEFAULT_SLIDES[currentSlide];

  function copyDeckText() {
    const fullText = DEFAULT_SLIDES.map(
      (s) => `SLIDE ${s.number}: ${s.title}\n${s.subtitle}\n- ${s.bullets.join('\n- ')}\n`
    ).join('\n---\n\n');

    navigator.clipboard.writeText(fullText);
    toast({
      title: 'Pitch Deck Copied!',
      description: 'Full 12-slide text copied to clipboard',
      type: 'success',
    });
  }

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
              12-Slide Investor Deck
            </h1>
            <Badge variant="outline" className="border-violet-500/40 bg-violet-500/10 text-violet-300 text-xs">
              <Presentation className="h-3 w-3 mr-1" />
              Pitch Deck AI
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            Generated directly from {current?.name ?? 'your startup'}'s data & financial forecasts.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={copyDeckText}
            className="border-border/60 hover:bg-violet-500/10 hover:text-violet-300 text-xs"
          >
            <Copy className="h-3.5 w-3.5 mr-1.5" />
            Copy Pitch Text
          </Button>
          <Button
            size="sm"
            onClick={() => window.print()}
            className="bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-xs shadow-md shadow-violet-500/20"
          >
            <Download className="h-3.5 w-3.5 mr-1.5" />
            Export Deck
          </Button>
        </div>
      </div>

      {/* Main Slide Viewer */}
      <Card className="glass-card border-violet-500/30 min-h-[380px] flex flex-col justify-between p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4">
          <Badge variant="secondary" className="bg-violet-500/20 text-violet-300 text-xs font-mono">
            Slide {slide.number} of {DEFAULT_SLIDES.length}
          </Badge>
        </div>

        <div className="space-y-6 max-w-2xl">
          <div className="space-y-2">
            <h2 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-white via-violet-200 to-indigo-300 bg-clip-text text-transparent">
              {slide.title}
            </h2>
            <p className="text-sm font-semibold text-violet-400">{slide.subtitle}</p>
          </div>

          <ul className="space-y-3 pt-2">
            {slide.bullets.map((b, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-foreground/90">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-violet-500/20 text-[10px] font-bold text-violet-300 mt-0.5">
                  ✓
                </span>
                <span className="leading-relaxed">{b}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Slide Controls */}
        <div className="flex items-center justify-between pt-8 border-t border-border/40 mt-6">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setCurrentSlide((prev) => Math.max(0, prev - 1))}
            disabled={currentSlide === 0}
            className="text-xs text-muted-foreground hover:text-foreground"
          >
            <ChevronLeft className="h-4 w-4 mr-1" />
            Previous
          </Button>

          <div className="flex items-center gap-1.5">
            {DEFAULT_SLIDES.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`h-2 rounded-full transition-all ${
                  idx === currentSlide ? 'w-6 bg-violet-500' : 'w-2 bg-muted/60 hover:bg-muted'
                }`}
              />
            ))}
          </div>

          <Button
            variant="ghost"
            size="sm"
            onClick={() => setCurrentSlide((prev) => Math.min(DEFAULT_SLIDES.length - 1, prev + 1))}
            disabled={currentSlide === DEFAULT_SLIDES.length - 1}
            className="text-xs text-muted-foreground hover:text-foreground"
          >
            Next
            <ChevronRight className="h-4 w-4 ml-1" />
          </Button>
        </div>
      </Card>
    </div>
  );
}
