export interface Startup {
    id: string;
    name: string;
    founderId: string;
    stage: 'idea' | 'validation' | 'mvp' | 'launch' | 'growth' | 'scale';
    createdAt: string;
    updatedAt: string;
}
export interface CreateStartupInput {
    name: string;
    founderId: string;
}
