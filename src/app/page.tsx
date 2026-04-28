"use client";

import { usePortfolio } from '@/context/PortfolioContext';
import { getTrends } from '@/services/marketService';
import Link from 'next/link';

export default function Dashboard() {
    const { portfolio } = usePortfolio();
    const trends = getTrends();

    // Sort by popularity for "Trending Now"
    const topTrends = [...trends].sort((a, b) => b.popularityScore - a.popularityScore).slice(0, 3);
    const heroTrend = topTrends[0];

    const portfolioChange = portfolio.totalValue - 100000;
    const isPositive = portfolioChange >= 0;

    return (
        <div className="page-container">
            <header style={{ marginBottom: '4rem', marginTop: '2rem', borderBottom: '2px solid black', paddingBottom: '2rem', textAlign: 'center' }}>
                <h1 style={{ fontSize: '6rem', fontWeight: 400, marginBottom: '0.5rem', lineHeight: 1, letterSpacing: '-0.03em' }} className="font-serif-italic">
                    The Daily Edit.
                </h1>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', fontWeight: 500, letterSpacing: '0.05em', textTransform: 'uppercase' }}>Curated investment intelligence for the <span style={{ color: 'var(--color-pink)', fontWeight: 700 }}>fashion conscious.</span></p>
            </header>

            {/* Marquee Section */}
            <div className="marquee-container">
                <div className="marquee-content">
                    LATEST DROPS: ARC'TERYX COLLAB SOLD OUT IN SECONDS +++ CARTIER TANK PRICES SURGE 15% +++ VINTAGE PRADA ARCHIVE OPENING IN MILAN +++ Y2K AESTHETIC DOMINATING TIKTOK +++ LATEST DROPS: ARC'TERYX COLLAB SOLD OUT IN SECONDS +++
                </div>
            </div>

            {/* Hero Section */}
            <section style={{ marginBottom: '4rem', borderBottom: '2px solid black', paddingBottom: '4rem' }}>
                <h2 style={{ fontSize: '1rem', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '1.5rem', color: 'var(--color-blue)', fontWeight: 800 }}>Market Mover</h2>
                <Link href={'/trend/' + heroTrend.id} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
                    <div style={{ position: 'relative', height: '600px', width: '100%', overflow: 'hidden', border: '2px solid black', boxShadow: '8px 8px 0px 0px var(--color-orange)' }}>
                        <img
                            src={heroTrend.imageUrl}
                            alt={heroTrend.name}
                            style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'grayscale(0%)' }}
                        />
                        <div style={{ position: 'absolute', top: '0', left: '0', background: 'var(--color-yellow)', color: 'black', padding: '0.5rem 1rem', fontSize: '1rem', fontWeight: 800, textTransform: 'uppercase', borderRight: '2px solid black', borderBottom: '2px solid black' }}>
                            Top Pick
                        </div>
                    </div>
                    <div>
                        <div style={{ fontSize: '5rem', lineHeight: 1, marginBottom: '1rem', color: 'black' }} className="font-serif-italic">{heroTrend.name}</div>
                        <p style={{ fontSize: '1.4rem', color: 'var(--text-secondary)', marginBottom: '2rem', lineHeight: 1.5, maxWidth: '90%', fontStyle: 'italic' }}>
                            "{heroTrend.description} This item is currently outperforming the broader market index by a significant margin."
                        </p>
                        <div style={{ display: 'flex', gap: '4rem', borderTop: '2px solid black', paddingTop: '2rem' }}>
                            <div>
                                <div style={{ fontSize: '0.9rem', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: '0.5rem', fontWeight: 700 }}>Current Price</div>
                                <div style={{ fontSize: '2.5rem', color: 'var(--color-blue)' }} className="font-mono">{heroTrend.currentPrice.toFixed(2)}</div>
                            </div>
                            <div>
                                <div style={{ fontSize: '0.9rem', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: '0.5rem', fontWeight: 700 }}>24h Change</div>
                                <div style={{ fontSize: '2.5rem' }} className={`font-mono ${heroTrend.currentPrice >= heroTrend.previousPrice ? 'text-green' : 'text-red'}`}>
                                    {heroTrend.currentPrice >= heroTrend.previousPrice ? '+' : ''}{(((heroTrend.currentPrice - heroTrend.previousPrice) / heroTrend.previousPrice) * 100).toFixed(2)}%
                                </div>
                            </div>
                        </div>
                    </div>
                </Link>
            </section>

            {/* Portfolio Summary Strip */}
            <section style={{ padding: '2rem 0', borderTop: '1px solid #333', borderBottom: '1px solid #333', marginBottom: '4rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <div style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Total Portfolio</div>
                    <div style={{ fontSize: '2.5rem', fontFamily: 'var(--font-serif)' }}>
                        {portfolio.totalValue.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
                    </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Cash Balance</div>
                    <div style={{ fontSize: '1.5rem' }}>
                        {portfolio.cash.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
                    </div>
                </div>
            </section>

            {/* Trending Grid */}
            <section>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '2rem' }}>
                    <h2 style={{ fontSize: '2rem' }}>Trending Now</h2>
                    <Link href="/market" style={{ fontSize: '0.9rem', borderBottom: '1px solid white', paddingBottom: '2px' }}>View All Markets</Link>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
                    {topTrends.map(trend => {
                        const isUp = trend.currentPrice >= trend.previousPrice;
                        const percentChange = ((trend.currentPrice - trend.previousPrice) / trend.previousPrice) * 100;

                        return (
                            <Link href={'/trend/' + trend.id} key={trend.id} style={{ display: 'block' }}>
                                <div style={{ height: '400px', marginBottom: '1rem', overflow: 'hidden' }}>
                                    <img
                                        src={trend.imageUrl}
                                        alt={trend.name}
                                        style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                                        className="trend-image"
                                    />
                                </div>

                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                    <div>
                                        <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>{trend.category}</div>
                                        <h3 style={{ fontSize: '1.5rem', margin: 0 }}>{trend.name}</h3>
                                    </div>
                                    <div style={{ textAlign: 'right' }}>
                                        <div style={{ fontSize: '1.1rem', fontWeight: 600 }}>{trend.currentPrice.toFixed(2)}</div>
                                        <div className={isUp ? 'text-green' : 'text-red'} style={{ fontSize: '0.9rem' }}>
                                            {isUp ? '↑' : '↓'} {Math.abs(percentChange).toFixed(2)}%
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        );
                    })}
                </div>
            </section>
        </div>
    );
}
