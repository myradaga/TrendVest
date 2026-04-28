"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserPortfolio, PortfolioItem } from '@/types';
import { getTrendById } from '@/services/marketService';

interface PortfolioContextType {
    portfolio: UserPortfolio;
    buyTrend: (trendId: string, quantity: number, price: number) => void;
    sellTrend: (trendId: string, quantity: number, price: number) => void;
}

const INITIAL_CASH = 100000;

const DEFAULT_PORTFOLIO: UserPortfolio = {
    cash: INITIAL_CASH,
    holdings: [],
    totalValue: INITIAL_CASH
};

const PortfolioContext = createContext<PortfolioContextType | undefined>(undefined);

export function PortfolioProvider({ children }: { children: React.ReactNode }) {
    const [portfolio, setPortfolio] = useState<UserPortfolio>(DEFAULT_PORTFOLIO);

    // Load from local storage
    useEffect(() => {
        const saved = localStorage.getItem('trendvest_portfolio_v2');
        if (saved) {
            try {
                setPortfolio(JSON.parse(saved));
            } catch (e) {
                console.error("Failed to load portfolio", e);
            }
        }
    }, []);

    // Save to local storage
    useEffect(() => {
        localStorage.setItem('trendvest_portfolio_v2', JSON.stringify(portfolio));
    }, [portfolio]);

    const calculateTotalValue = (cash: number, holdings: PortfolioItem[]) => {
        let holdingsValue = 0;
        holdings.forEach(item => {
            const trend = getTrendById(item.trendId);
            if (trend) {
                holdingsValue += item.quantity * trend.currentPrice;
            }
        });
        return cash + holdingsValue;
    };

    const buyTrend = (trendId: string, quantity: number, price: number) => {
        const cost = quantity * price;
        if (portfolio.cash < cost) return;

        const newHoldings = [...portfolio.holdings];
        const existingIndex = newHoldings.findIndex(h => h.trendId === trendId);

        if (existingIndex >= 0) {
            const item = newHoldings[existingIndex];
            const totalCost = item.avgBuyPrice * item.quantity + cost;
            const totalQuantity = item.quantity + quantity;
            newHoldings[existingIndex] = {
                ...item,
                quantity: totalQuantity,
                avgBuyPrice: totalCost / totalQuantity
            };
        } else {
            newHoldings.push({ trendId, quantity, avgBuyPrice: price });
        }

        setPortfolio(prev => ({
            ...prev,
            cash: prev.cash - cost,
            holdings: newHoldings,
            totalValue: calculateTotalValue(prev.cash - cost, newHoldings)
        }));
    };

    const sellTrend = (trendId: string, quantity: number, price: number) => {
        const newHoldings = [...portfolio.holdings];
        const existingIndex = newHoldings.findIndex(h => h.trendId === trendId);

        if (existingIndex === -1 || newHoldings[existingIndex].quantity < quantity) return;

        const item = newHoldings[existingIndex];
        const revenue = quantity * price;

        if (item.quantity === quantity) {
            newHoldings.splice(existingIndex, 1);
        } else {
            newHoldings[existingIndex] = {
                ...item,
                quantity: item.quantity - quantity
            };
        }

        setPortfolio(prev => ({
            ...prev,
            cash: prev.cash + revenue,
            holdings: newHoldings,
            totalValue: calculateTotalValue(prev.cash + revenue, newHoldings)
        }));
    };

    return (
        <PortfolioContext.Provider value={{ portfolio, buyTrend, sellTrend }}>
            {children}
        </PortfolioContext.Provider>
    );
}

export function usePortfolio() {
    const context = useContext(PortfolioContext);
    if (context === undefined) {
        throw new Error('usePortfolio must be used within a PortfolioProvider');
    }
    return context;
}
