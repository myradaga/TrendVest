import { Trend, HistoryPoint } from '@/types';

// Helper to generate safe mock data history without template literal complexity
function generateHistory(basePrice: number, volatility: number): HistoryPoint[] {
    const history: HistoryPoint[] = [];
    for (let i = 0; i < 30; i++) {
        const day = i + 1;
        // Simple string concatenation to avoid syntax errors
        const dateStr = 'Day ' + day;
        const randomShift = (Math.random() - 0.5) * volatility;
        const value = basePrice + randomShift + i;
        history.push({ date: dateStr, value: value });
    }
    return history;
}

const MOCK_TRENDS: Trend[] = [
    {
        id: '1',
        name: 'Vintage Prada',
        category: 'Vintage',
        currentPrice: 142.50,
        previousPrice: 128.00,
        allTimeHigh: 155.00,
        volatility: 'Medium',
        popularityScore: 85,
        description: 'Archive Prada pieces from the 90s are seeing a resurgence.',
        imageUrl: 'https://placehold.co/800x1000/f0f0f0/111111?text=VINTAGE+PRADA&font=playfair-display',
        signals: [
            { type: 'Search', message: 'Search volume +40% this week', sentiment: 'Positive' },
            { type: 'Social', message: 'TikTok mentions spiking', sentiment: 'Positive' }
        ],
        history: generateHistory(100, 50)
    },
    {
        id: '2',
        name: 'Adidas Sambas',
        category: 'Sneakers',
        currentPrice: 110.00,
        previousPrice: 115.00,
        allTimeHigh: 180.00,
        volatility: 'Low',
        popularityScore: 92,
        description: 'The defining shoe of the early 2020s is showing signs of market saturation.',
        imageUrl: 'https://placehold.co/800x1000/f0f0f0/111111?text=ADIDAS+SAMBA&font=playfair-display',
        signals: [
            { type: 'Resale', message: 'Resale premiums dropping', sentiment: 'Negative' }
        ],
        history: generateHistory(120, 20)
    },
    {
        id: '3',
        name: 'Quiet Luxury',
        category: 'Luxury',
        currentPrice: 210.00,
        previousPrice: 205.00,
        allTimeHigh: 210.00,
        volatility: 'Low',
        popularityScore: 78,
        description: 'Minimalist, logo-free luxury continues to perform well.',
        imageUrl: 'https://placehold.co/800x1000/f0f0f0/111111?text=QUIET+LUXURY&font=playfair-display',
        signals: [
            { type: 'Search', message: 'Consistent long-term growth', sentiment: 'Positive' }
        ],
        history: generateHistory(180, 10)
    },
    {
        id: '4',
        name: 'Arc\'teryx Beta',
        category: 'Gorpcore',
        currentPrice: 400.00,
        previousPrice: 350.00,
        allTimeHigh: 450.00,
        volatility: 'Medium',
        popularityScore: 95,
        description: 'Technical outerwear crossing over into high fashion street style.',
        imageUrl: 'https://placehold.co/800x1000/f0f0f0/111111?text=GORPCORE&font=playfair-display',
        signals: [
            { type: 'Weather', message: 'Rainy season driving demand', sentiment: 'Positive' }
        ],
        history: generateHistory(380, 40)
    },
    {
        id: '5',
        name: 'Cartier Tank',
        category: 'Watches',
        currentPrice: 3200.00,
        previousPrice: 3100.00,
        allTimeHigh: 3500.00,
        volatility: 'Low',
        popularityScore: 88,
        description: 'The definitive dress watch returning to wrists everywhere.',
        imageUrl: 'https://placehold.co/800x1000/f0f0f0/111111?text=CARTIER+TANK&font=playfair-display',
        signals: [
            { type: 'Celebrity', message: 'Seen on major red carpets', sentiment: 'Positive' }
        ],
        history: generateHistory(3100, 100)
    },
    {
        id: '6',
        name: 'Y2K Blumarine',
        category: 'Vintage',
        currentPrice: 240.00,
        previousPrice: 180.00,
        allTimeHigh: 280.00,
        volatility: 'High',
        popularityScore: 90,
        description: 'Early 2000s Italian glamour with rose prints and cardigans.',
        imageUrl: 'https://placehold.co/800x1000/f0f0f0/111111?text=Y2K+BLUMARINE&font=playfair-display',
        signals: [
            { type: 'Depop', message: 'Search volume +200%', sentiment: 'Positive' }
        ],
        history: generateHistory(200, 60)
    },
    {
        id: '7',
        name: 'Archive Raf',
        category: 'Archive',
        currentPrice: 1500.00,
        previousPrice: 1450.00,
        allTimeHigh: 2000.00,
        volatility: 'Medium',
        popularityScore: 75,
        description: 'Museum-grade pieces from seminal collections.',
        imageUrl: 'https://placehold.co/800x1000/f0f0f0/111111?text=ARCHIVE+RAF&font=playfair-display',
        signals: [
            { type: 'Auction', message: 'Record hammer price at Grailed', sentiment: 'Positive' }
        ],
        history: generateHistory(1400, 100)
    }
];

export const getTrends = (): Trend[] => {
    return MOCK_TRENDS;
};

export const getTrendById = (id: string): Trend | undefined => {
    return MOCK_TRENDS.find(t => t.id === id);
};
