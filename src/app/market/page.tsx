"use client";

import { getTrends } from '@/services/marketService';
import Link from 'next/link';

export default function Marketplace() {
    const trends = getTrends();

    return (
        <div className="page-container">
            <header style={{ marginBottom: '4rem', marginTop: '2rem', textAlign: 'center' }}>
                <h1 style={{ fontSize: '3.5rem', fontWeight: 400, marginBottom: '0.5rem' }} className="font-serif-italic">
                    Marketplace
                </h1>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', fontWeight: 500 }}>Discover emerging <span style={{ color: 'var(--color-blue)', fontWeight: 700 }}>cultural assets.</span></p>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '3rem' }}>
                {trends.map(trend => {
                    const isUp = trend.currentPrice >= trend.previousPrice;
                    const percentChange = ((trend.currentPrice - trend.previousPrice) / trend.previousPrice) * 100;

                    return (
                        <Link href={'/trend/' + trend.id} key={trend.id} style={{ display: 'block', color: 'inherit' }} className="group">
                            <div style={{ position: 'relative', height: '450px', marginBottom: '1.5rem', overflow: 'hidden', border: '2px solid black', boxShadow: '6px 6px 0px 0px var(--color-blue)', transition: 'all 0.2s ease' }} className="group-hover:translate-x-[-2px] group-hover:translate-y-[-2px] group-hover:shadow-[8px_8px_0px_0px_var(--color-blue)]">
                                <img
                                    src={trend.imageUrl}
                                    alt={trend.name}
                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                    className="group-hover:scale-105 transition-transform duration-500"
                                />
                                <div style={{ position: 'absolute', top: '0', right: '0', background: 'var(--color-yellow)', color: 'black', padding: '0.25rem 0.75rem', fontSize: '0.9rem', fontWeight: 800, borderLeft: '2px solid black', borderBottom: '2px solid black' }} className="font-mono">
                                    {trend.currentPrice.toFixed(2)}
                                </div>
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderTop: '2px solid black', paddingTop: '0.8rem' }}>
                                <div>
                                    <div style={{ fontSize: '0.8rem', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: '0.25rem', fontWeight: 700 }} className="font-mono">
                                        {trend.category}
                                    </div>
                                    <h3 style={{ fontSize: '1.75rem', margin: 0, lineHeight: 1 }} className="font-serif-italic">{trend.name}</h3>
                                </div>

                                <div className={`font-mono ${isUp ? 'text-green' : 'text-red'}`} style={{ fontWeight: 700, fontSize: '1.1rem', marginTop: '0.2rem' }}>
                                    {isUp ? '↑' : '↓'} {Math.abs(percentChange).toFixed(2)}%
                                </div>
                            </div>
                        </Link>
                    );
                })}
            </div>
        </div>
    );
}
