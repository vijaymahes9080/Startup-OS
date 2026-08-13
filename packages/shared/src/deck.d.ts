export interface DeckSlide {
    slide: number;
    title: string;
    content: string[];
}
export interface InvestorDeck {
    slides: DeckSlide[];
    generatedAt: string;
    fundedBy: number;
    investorDataLink: boolean;
}
export interface DeckInput {
    startupId: string;
}
