export default function Leaderboard() {
    const users = [
        { rank: 1, name: 'AlexTheKid', return: 42.5, portfolio: 'Streetwear Heavy' },
        { rank: 2, name: 'GoldenSachs', return: 38.2, portfolio: 'Luxury Vintage' },
        { rank: 3, name: 'HypeBeast99', return: 21.0, portfolio: 'Sneaker Arbitrage' },
        { rank: 4, name: 'You', return: 0.0, portfolio: 'Diversified', highlight: true },
        { rank: 5, name: 'BearMarket', return: -5.4, portfolio: 'Short Selling' },
    ];

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <header style={{ marginBottom: '3rem', textAlign: 'center' }}>
                <h1 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '0.5rem' }}>
                    Global Leaderboard
                </h1>
                <p style={{ color: 'var(--text-secondary)' }}>Top performing portfolios this week.</p>
            </header>

            <div className="glass-panel">
                {users.map(user => (
                    <div
                        key={user.rank}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            padding: '1.5rem',
                            borderBottom: '1px solid rgba(255,255,255,0.05)',
                            background: user.highlight ? 'rgba(108, 92, 231, 0.1)' : 'transparent',
                            borderLeft: user.highlight ? '4px solid var(--accent-purple)' : '4px solid transparent'
                        }}
                    >
                        <div style={{ width: '50px', fontSize: '1.5rem', fontWeight: 800, color: user.rank <= 3 ? 'var(--text-primary)' : 'var(--text-secondary)' }}>
                            {user.rank}
                        </div>
                        <div style={{ flex: 1 }}>
                            <div style={{ fontWeight: 700, fontSize: '1.1rem' }}>{user.name}</div>
                            <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Strategy: {user.portfolio}</div>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                            <div className={user.return >= 0 ? 'text-green' : 'text-red'} style={{ fontSize: '1.25rem', fontWeight: 700 }}>
                                {user.return > 0 ? '+' : ''}{user.return}%
                            </div>
                            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>7 Day Return</div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
