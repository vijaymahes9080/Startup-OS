export type HealthDimension =
  | 'problem'
  | 'market'
  | 'product'
  | 'competition'
  | 'revenue'
  | 'team'
  | 'finance';

export interface HealthScore {
  overall: number;
  dimensions: Record<HealthDimension, number>;
  nextBestAction: string;
  computedAt: string;
}

export interface IntelligenceInput {
  startupId: string;
}
