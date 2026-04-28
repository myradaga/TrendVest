"use client";

import React, { useState } from 'react';
import { getTrendById } from '@/services/marketService';
import { usePortfolio } from '@/context/PortfolioContext';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function TrendDetail({ params }: { params: { id: string } }) {
    const trend = getTrendById(params.id);
    const { buyTrend, sellTrend, portfolio } = usePortfolio();
    const [quantity, setQuantity] = useState(1);
    const [tradeType, setTradeType] = useState<'BUY' | 'SELL'>('BUY');

    if (!trend) return <div>Trend not found</div>;

    const currentHolding = portfolio.holdings.find(h => h.trendId === trend.id);
    const isUp = trend.currentPrice >= trend.previousPrice;
    const percentChange = ((trend.currentPrice - trend.previousPrice) / trend.previousPrice) * 100;

    const handleTrade = () => {
        if (tradeType === 'BUY') {
            buyTrend(trend.id, quantity, trend.currentPrice);
            alert('Order Executed');
        } else {
            if (!currentHolding || currentHolding.quantity < quantity) {
                alert("Insufficient holdings");
                return;
            }
            sellTrend(trend.id, quantity, trend.currentPrice);
            alert('Order Executed');
        }
    };

    return (
        <div style={{ height: '100vh', display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
            {/* Left Column: Imagery */}
            <div style={{ position: 'relative', height: '100%', overflow: 'hidden' }}>
                <img
                    src={trend.imageUrl}
                    alt={trend.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div style={{ position: 'absolute', bottom: '2rem', left: '2rem', right: '2rem' }}>
                    <h1 style={{ fontSize: '4rem', fontWeight: 400, lineHeight: 1, marginBottom: '0.5rem', mixBlendMode: 'difference' }}>{trend.name}</h1>
                    <p style={{ fontSize: '1.2rem', color: 'rgba(255,255,255,0.8)', maxWidth: '500px' }}>{trend.description}</p>
                </div>
            </div>

            {/* Right Column: Data & Trading */}
            <div style={{ padding: '4rem', overflowY: 'auto', background: 'var(--bg-primary)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '3rem' }}>
                    <div>
                        <div style={{ textTransform: 'uppercase', letterSpacing: '2px', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Identifier</div>
                        <div style={{ fontSize: '1.5rem' }}>{trend.id.padStart(4, '0')}</div>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: '3rem', lineHeight: 1 }}>{trend.currentPrice.toFixed(2)}</div>
                        <div className={isUp ? 'text-green' : 'text-red'} style={{ fontSize: '1.2rem' }}>
                            {isUp ? '+' : ''}{Math.abs(percentChange).toFixed(2)}%
                        </div>
                    </div>
                </div>

                <div style={{ height: '300px', marginBottom: '3rem' }}>
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={trend.history}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                            <XAxis dataKey="date" hide />
                            <YAxis domain={['auto', 'auto']} stroke="#888" />
                            <Tooltip
                                contentStyle={{ backgroundColor: '#000', borderColor: '#333' }}
                                itemStyle={{ color: 'white' }}
                            />
                            <Line type="monotone" dataKey="value" stroke="white" strokeWidth={2} dot={false} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>

                <div style={{ borderTop: '1px solid #333', paddingTop: '2rem' }}>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Trade Position</h3>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                        <button
                            onClick={() => setTradeType('BUY')}
                            style={{
                                padding: '1rem',
                                background: tradeType === 'BUY' ? 'white' : 'transparent',
                                color: tradeType === 'BUY' ? 'black' : 'white',
                                border: '1px solid white',
                                cursor: 'pointer',
                                fontSize: '1rem'
                            }}
                        >
                            LONG
                        </button>
                        <button
                            onClick={() => setTradeType('SELL')}
                            style={{
                                padding: '1rem',
                                background: tradeType === 'SELL' ? 'white' : 'transparent',
                                color: tradeType === 'SELL' ? 'black' : 'white',
                                border: '1px solid white',
                                cursor: 'pointer',
                                fontSize: '1rem'
                            }}
                        >
                            SHORT
                        </button>
                    </div>

                    <div style={{ marginBottom: '2rem' }}>
                        <input
                            type="number"
                            min="1"
                            value={quantity}
                            onChange={(e) => setQuantity(Number(e.target.value))}
                            style={{
                                width: '100%',
                                padding: '1rem',
                                background: 'transparent',
                                border: '1px solid #333',
                                color: 'white',
                                fontSize: '2rem',
                                textAlign: 'center'
                            }}
                        />
                        <div style={{ textAlign: 'center', marginTop: '0.5rem', color: 'var(--text-secondary)' }}>
                            Est. {tradeType === 'BUY' ? 'Cost' : 'Credit'}: {'$' + (quantity * trend.currentPrice).toLocaleString()}
                        </div>
                    </div>

                    <button
                        className="btn-primary"
                        style={{ width: '100%' }}
                        onClick={handleTrade}
                    >
                        EXECUTE ORDER
                    </button>
                </div>

                <div style={{ marginTop: '2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                    Funds Available: {'$' + portfolio.cash.toLocaleString()}
                </div>
            </div>
        </div>
    );
}
