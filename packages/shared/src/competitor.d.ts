export interface Competitor {
    name: string;
    pricing: number;
    features: 'Low' | 'Medium' | 'High';
    target: string;
    weakness: string;
}
export interface CompetitorIntelligenceResult {
    competitors: Competitor[];
    gaps: string[];
    opportunity: string;
}
export interface CompetitorInput {
    idea: string;
}
