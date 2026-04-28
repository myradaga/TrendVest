"use client";

import { usePortfolio } from '@/context/PortfolioContext';
import { getTrendById } from '@/services/marketService';

export default function Portfolio() {
    const { portfolio } = usePortfolio();

    return (
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
            <header style={{ marginBottom: '3rem' }}>
                <h1 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '0.5rem' }}>
                    Portfolio Analysis
                </h1>
                <p style={{ color: 'var(--text-secondary)' }}>Track your performance and asset allocation.</p>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '3rem' }}>
                <div className="glass-panel" style={{ padding: '2rem' }}>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>NET LIQUIDATION VALUE</div>
                    <div style={{ fontSize: '2.5rem', fontWeight: 700 }}>
                        {portfolio.totalValue.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
                    </div>
                </div>
                <div className="glass-panel" style={{ padding: '2rem' }}>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>AVAILABLE BUYING POWER</div>
                    <div style={{ fontSize: '2.5rem', fontWeight: 700 }}>
                        {portfolio.cash.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
                    </div>
                </div>
            </div>

            <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1.5rem' }}>Current Holdings</h2>

            <div className="glass-panel" style={{ overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                    <thead>
                        <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.05)' }}>
                            <th style={{ padding: '1.5rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Asset</th>
                            <th style={{ padding: '1.5rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Status</th>
                            <th style={{ padding: '1.5rem', fontWeight: 600, color: 'var(--text-secondary)', textAlign: 'right' }}>Qty</th>
                            <th style={{ padding: '1.5rem', fontWeight: 600, color: 'var(--text-secondary)', textAlign: 'right' }}>Avg Cost</th>
                            <th style={{ padding: '1.5rem', fontWeight: 600, color: 'var(--text-secondary)', textAlign: 'right' }}>Current Price</th>
                            <th style={{ padding: '1.5rem', fontWeight: 600, color: 'var(--text-secondary)', textAlign: 'right' }}>P/L</th>
                        </tr>
                    </thead>
                    <tbody>
                        {portfolio.holdings.length === 0 ? (
                            <tr>
                                <td colSpan={6} style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>No active positions.</td>
                            </tr>
                        ) : (
                            portfolio.holdings.map(item => {
                                const trend = getTrendById(item.trendId);
                                if (!trend) return null;
                                const marketValue = trend.currentPrice * item.quantity;
                                const costBasis = item.avgBuyPrice * item.quantity;
                                const pl = marketValue - costBasis;
                                const plPercent = (pl / costBasis) * 100;

                                return (
                                    <tr key={item.trendId} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                        <td style={{ padding: '1.5rem', fontWeight: 600 }}>{trend.name}</td>
                                        <td style={{ padding: '1.5rem' }}><span style={{ fontSize: '0.8rem', padding: '4px 8px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px' }}>LONG</span></td>
                                        <td style={{ padding: '1.5rem', textAlign: 'right' }}>{item.quantity}</td>
                                        <td style={{ padding: '1.5rem', textAlign: 'right' }}>{item.avgBuyPrice.toFixed(2)}</td>
                                        <td style={{ padding: '1.5rem', textAlign: 'right' }}>{trend.currentPrice.toFixed(2)}</td>
                                        <td style={{ padding: '1.5rem', textAlign: 'right', fontWeight: 600 }} className={pl >= 0 ? 'text-green' : 'text-red'}>
                                            {pl >= 0 ? '+' : ''}{pl.toFixed(2)} ({plPercent.toFixed(2)}%)
                                        </td>
                                    </tr>
                                );
                            })
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
