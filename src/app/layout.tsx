import type { Metadata } from 'next';
import './globals.css';
import { PortfolioProvider } from '@/context/PortfolioContext';
import Link from 'next/link';

export const metadata: Metadata = {
    title: 'TrendVest - Invest in Culture',
    description: 'The Bloomberg Terminal for Fashion Trends',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body>
                <PortfolioProvider>
                    <div style={{ display: 'flex', minHeight: '100vh' }}>
                        {/* Sidebar Navigation */}
                        <nav style={{
                            width: '240px',
                            borderRight: '1px solid rgba(255,255,255,0.1)',
                            padding: '2rem',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '2rem',
                            position: 'fixed',
                            height: '100%',
                            backgroundColor: 'var(--bg-primary)',
                            zIndex: 10
                        }}>
                            <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'white' }}>
                                TrendVest<span style={{ color: 'var(--accent-purple)' }}>.</span>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                <Link href="/" style={{ opacity: 0.8, fontWeight: 500 }}>Dashboard</Link>
                                <Link href="/market" style={{ opacity: 0.8, fontWeight: 500 }}>Marketplace</Link>
                                <Link href="/portfolio" style={{ opacity: 0.8, fontWeight: 500 }}>Portfolio</Link>
                                <Link href="/leaderboard" style={{ opacity: 0.8, fontWeight: 500 }}>Leaderboard</Link>
                            </div>

                            <div style={{ marginTop: 'auto', fontSize: '0.8rem', opacity: 0.5 }}>
                                MVP Build v1.0
                            </div>
                        </nav>

                        {/* Main Content Area */}
                        <main style={{ marginLeft: '240px', flex: 1, padding: '4rem 2rem', minHeight: '100vh', backgroundColor: 'var(--bg-primary)' }}>
                            <div style={{ maxWidth: '900px', margin: '0 auto', width: '100%' }}>
                                {children}
                            </div>
                        </main>
                    </div>
                </PortfolioProvider>
            </body>
        </html>
    );
}
