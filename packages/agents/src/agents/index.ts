import { Orchestrator } from '../orchestrator.js';
import { IdeaAgent } from './idea.agent.js';
import { CompetitorAgent } from './competitor.agent.js';
import { MvpAgent } from './mvp.agent.js';
import { FinanceAgent } from './finance.agent.js';
import { IntelligenceAgent } from './intelligence.agent.js';
import { PitchDeckAgent } from './pitch-deck.agent.js';
import { PitchEmailAgent } from './pitch-email.agent.js';
import { MarketResearchAgent } from './market-research.agent.js';
import { RiskScorerAgent } from './risk-scorer.agent.js';

export * from '../types.js';
export * from '../llm.js';
export * from '../orchestrator.js';
export { IdeaAgent } from './idea.agent.js';
export { CompetitorAgent } from './competitor.agent.js';
export { MvpAgent } from './mvp.agent.js';
export { FinanceAgent } from './finance.agent.js';
export { IntelligenceAgent } from './intelligence.agent.js';
export { PitchDeckAgent } from './pitch-deck.agent.js';
export { PitchEmailAgent } from './pitch-email.agent.js';
export { MarketResearchAgent } from './market-research.agent.js';
export { RiskScorerAgent } from './risk-scorer.agent.js';

export function createDefaultOrchestrator(): Orchestrator {
  const orchestrator = new Orchestrator();
  orchestrator.register(new IdeaAgent());
  orchestrator.register(new CompetitorAgent());
  orchestrator.register(new MvpAgent());
  orchestrator.register(new FinanceAgent());
  orchestrator.register(new IntelligenceAgent());
  orchestrator.register(new PitchDeckAgent());
  orchestrator.register(new PitchEmailAgent());
  orchestrator.register(new MarketResearchAgent());
  orchestrator.register(new RiskScorerAgent());
  return orchestrator;
}
