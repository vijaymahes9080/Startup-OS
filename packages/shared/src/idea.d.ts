export interface IdeaValidationResult {
    idea: string;
    problem: string;
    targetCustomers: string[];
    marketSizeEstimate: string;
    painPoints: string[];
    existingSolutions: string[];
    uniquenessScore: number;
    feasibilityScore: number;
    businessPotential: number;
    risks: string[];
    validationExperiments: string[];
    ideaScore: number;
    missingEvidence: string[];
}
export interface IdeaInput {
    idea: string;
}
