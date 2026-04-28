export interface Trend {
    id: string;
    name: string;
    category: string;
    currentPrice: number;
    previousPrice: number;
    allTimeHigh: number;
    volatility: string;
    popularityScore: number;
    description: string;
    imageUrl: string;
    signals: Signal[];
    history: HistoryPoint[];
}

export interface Signal {
    type: string;
    message: string;
    sentiment: 'Positive' | 'Negative' | 'Neutral';
}

export interface HistoryPoint {
    date: string;
    value: number;
}

export interface PortfolioItem {
    trendId: string;
    quantity: number;
    avgBuyPrice: number;
}

export interface UserPortfolio {
    cash: number;
    holdings: PortfolioItem[];
    totalValue: number;
}
