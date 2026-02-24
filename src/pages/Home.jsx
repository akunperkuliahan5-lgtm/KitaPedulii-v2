import { useState, useMemo } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { campaigns, areas, categories, formatCurrency, formatShortCurrency } from '../data/campaigns'
import BottomNav from '../components/BottomNav'
import PrayerWidget from '../components/PrayerWidget'

export default function Home() {
    const [searchQuery, setSearchQuery] = useState('')
    const [activeArea, setActiveArea] = useState('Semua')
    const [activeCategory, setActiveCategory] = useState('Semua')
    const [activeQuickFilter, setActiveQuickFilter] = useState(null)

    const filteredCampaigns = useMemo(() => {
        let result = [...campaigns]

        // Search
        if (searchQuery.trim()) {
            const q = searchQuery.toLowerCase()
            result = result.filter(
                c =>
                    c.title.toLowerCase().includes(q) ||
                    c.organization.toLowerCase().includes(q) ||
                    c.area.toLowerCase().includes(q)
            )
        }

        // Area filter
        if (activeArea !== 'Semua') {
            result = result.filter(c => c.area === activeArea)
        }

        // Category filter
        if (activeCategory !== 'Semua') {
            result = result.filter(c => c.category === activeCategory)
        }

        // Quick filters
        if (activeQuickFilter === 'urgent') {
            result = result.filter(c => {
                const pct = (c.collected_amount / c.target_amount) * 100
                return pct >= 70 && pct < 100
            })
        }

        return result
    }, [searchQuery, activeArea, activeCategory, activeQuickFilter])

    const getProgress = c => Math.min((c.collected_amount / c.target_amount) * 100, 100)

    return (
        <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col relative overflow-hidden">
            {/* Prayer Widget at the very top as per design */}
            <div style={{ marginTop: '1rem' }}>
                <PrayerWidget />
            </div>

            {/* Search Bar - Sticky */}
            <header className="pb-2 px-6 sticky top-0 z-20 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-sm pt-2">
                <div className="relative group mt-1">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none" style={{ position: 'absolute', top: 0, bottom: 0, left: 0, paddingLeft: '1rem', display: 'flex', alignItems: 'center' }}>
                        <span className="material-icons-round text-primary text-xl" style={{ color: 'var(--color-primary)', fontSize: '1.25rem' }}>search</span>
                    </div>
                    <input
                        className="block w-full pl-11 pr-4 py-3 bg-white dark:bg-card-dark border-none rounded-full text-sm shadow-sm placeholder-gray-400 focus:ring-2 focus:ring-primary focus:outline-none transition-all duration-300"
                        style={{ width: '100%', paddingLeft: '2.75rem', paddingRight: '1rem', paddingTop: '0.75rem', paddingBottom: '0.75rem', backgroundColor: 'var(--bg-card)', border: 'none', borderRadius: 'var(--radius-full)', fontSize: '0.875rem', outline: 'none' }}
                        type="text"
                        placeholder="Cari masjid atau yayasan..."
                        value={searchQuery}
                        onChange={e => setSearchQuery(e.target.value)}
                        id="search-input"
                    />
                    <div className="absolute inset-y-0 right-0 pr-2 flex items-center" style={{ position: 'absolute', top: 0, bottom: 0, right: 0, paddingRight: '0.5rem', display: 'flex', alignItems: 'center' }}>
                        <button className="p-2 bg-primary/10 hover:bg-primary/20 rounded-full text-primary-dark dark:text-primary transition-colors" style={{ padding: '0.5rem', backgroundColor: 'var(--color-primary-glow)', border: 'none', borderRadius: 'var(--radius-full)', color: 'var(--color-primary-dark)', cursor: 'pointer' }}>
                            <span className="material-icons-round text-xl" style={{ fontSize: '1.25rem' }}>tune</span>
                        </button>
                    </div>
                </div>
            </header>

            {/* Filter Pills - Sticky */}
            <div className="px-6 pb-6 overflow-x-auto no-scrollbar flex space-x-3 sticky top-[76px] z-10 bg-gradient-to-b from-background-light via-background-light to-transparent dark:from-background-dark dark:via-background-dark pt-1" style={{ display: 'flex', paddingLeft: '1.5rem', paddingRight: '1.5rem', paddingBottom: '1.5rem', overflowX: 'auto', gap: '0.75rem', whiteSpace: 'nowrap', sticky: 'top', top: '76px', zIndex: 10 }}>
                {categories.map(cat => (
                    <button
                        key={cat}
                        className={activeCategory === cat ? "flex-shrink-0 flex items-center bg-primary text-black font-semibold px-4 py-2.5 rounded-full text-sm shadow-lg shadow-primary/30" : "flex-shrink-0 flex items-center bg-white dark:bg-card-dark text-text-muted-light dark:text-text-muted-dark font-medium px-4 py-2.5 rounded-full text-sm border border-gray-100 dark:border-gray-800 shadow-sm whitespace-nowrap"}
                        style={{
                            flexShrink: 0,
                            display: 'flex',
                            alignItems: 'center',
                            backgroundColor: activeCategory === cat ? 'var(--color-primary)' : 'var(--bg-card)',
                            color: activeCategory === cat ? '#000' : 'var(--text-muted)',
                            fontWeight: activeCategory === cat ? 700 : 500,
                            padding: '0.625rem 1rem',
                            borderRadius: 'var(--radius-full)',
                            fontSize: '0.875rem',
                            border: activeCategory === cat ? 'none' : '1px solid var(--border-color)',
                            boxShadow: activeCategory === cat ? '0 4px 12px var(--color-primary-glow)' : 'var(--shadow-sm)',
                            cursor: 'pointer'
                        }}
                        onClick={() => setActiveCategory(cat)}
                    >
                        <span className="material-icons-round text-lg mr-1.5" style={{ fontSize: '1.125rem', marginRight: '0.375rem', color: activeCategory === cat ? '#000' : 'var(--color-primary)' }}>
                            {cat === 'Semua' ? 'grid_view' : cat === 'Masjid' ? 'mosque' : 'child_care'}
                        </span>
                        {cat}
                    </button>
                ))}
            </div>

            {/* Campaign List */}
            <main className="flex-1 px-6 pb-32 space-y-6 overflow-y-auto no-scrollbar" style={{ paddingLeft: '1.5rem', paddingRight: '1.5rem', paddingBottom: '8rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {filteredCampaigns.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
                        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔍</div>
                        <div style={{ fontWeight: 700, marginBottom: '0.35rem' }}>Tidak ada campaign ditemukan</div>
                        <div className="text-sm text-muted">Coba ubah filter atau kata kunci pencarian</div>
                    </div>
                ) : (
                    filteredCampaigns.map((campaign, i) => (
                        <article
                            key={campaign.id}
                            className="bg-card-light dark:bg-card-dark rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-800/50 hover:shadow-md transition-shadow duration-300"
                            style={{
                                backgroundColor: 'var(--bg-card)',
                                borderRadius: 'var(--radius-xl)',
                                padding: '1rem',
                                border: '1px solid var(--border-color)',
                                boxShadow: 'var(--shadow-sm)',
                                animation: 'fadeInUp 0.5s ease backwards',
                                animationDelay: `${i * 0.1}s`
                            }}
                        >
                            <Link to={`/campaign/${campaign.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                                <div className="relative h-48 w-full rounded-lg overflow-hidden mb-4 group" style={{ position: 'relative', height: '12rem', width: '100%', borderRadius: 'var(--radius-lg)', overflow: 'hidden', marginBottom: '1rem' }}>
                                    <img
                                        src={campaign.image}
                                        alt={campaign.title}
                                        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                        loading="lazy"
                                    />
                                    <div className="absolute top-3 left-3 bg-primary text-black text-xs font-bold px-3 py-1 rounded-full shadow-sm" style={{ position: 'absolute', top: '0.75rem', left: '0.75rem', backgroundColor: 'var(--color-primary)', color: '#000', fontSize: '0.75rem', fontWeight: 700, padding: '0.25rem 0.75rem', borderRadius: 'var(--radius-full)' }}>
                                        {campaign.type === 'mosque' ? 'Masjid' : 'Panti'}
                                    </div>
                                    <div className="absolute top-3 right-3 bg-white/90 dark:bg-black/60 backdrop-blur text-xs font-semibold px-2 py-1 rounded-full flex items-center shadow-sm" style={{ position: 'absolute', top: '0.75rem', right: '0.75rem', backgroundColor: 'rgba(255,255,255,0.9)', fontSize: '0.75rem', fontWeight: 600, padding: '0.25rem 0.5rem', borderRadius: 'var(--radius-full)', display: 'flex', alignItems: 'center' }}>
                                        <span className="material-icons-round text-blue-500 text-sm mr-1" style={{ fontSize: '0.875rem', marginRight: '0.25rem', color: 'var(--color-info)' }}>verified</span>
                                        Terverifikasi
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <div style={{ marginBottom: '0.75rem' }}>
                                        <h3 className="text-lg font-bold leading-tight mb-1 text-gray-900 dark:text-white" style={{ fontSize: '1.125rem', fontWeight: 700, margin: 0, marginBottom: '0.25rem', color: 'var(--text-primary)' }}>{campaign.title}</h3>
                                        <p className="text-sm text-text-muted-light dark:text-text-muted-dark line-clamp-2" style={{ fontSize: '0.875rem', color: 'var(--text-muted)', margin: 0 }}>
                                            {campaign.organization} • {campaign.area}
                                        </p>
                                    </div>
                                    <div className="space-y-2" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                        <div className="flex justify-between text-xs font-medium" style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', fontWeight: 500 }}>
                                            <span className="text-primary-dark dark:text-primary" style={{ color: 'var(--color-primary-dark)' }}>{formatCurrency(campaign.collected_amount)}</span>
                                            <span className="text-text-muted-light dark:text-text-muted-dark" style={{ color: 'var(--text-muted)' }}>dari {formatShortCurrency(campaign.target_amount)}</span>
                                        </div>
                                        <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-2.5 overflow-hidden" style={{ width: '100%', backgroundColor: 'var(--bg-tertiary)', borderRadius: 'var(--radius-full)', height: '0.625rem', overflow: 'hidden' }}>
                                            <div className="bg-primary h-2.5 rounded-full" style={{ backgroundColor: 'var(--color-primary)', height: '0.625rem', borderRadius: 'var(--radius-full)', width: `${getProgress(campaign)}%` }}></div>
                                        </div>
                                        <div className="flex justify-between text-xs text-text-muted-light dark:text-text-muted-dark mt-1" style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                                            <span>{Math.round(getProgress(campaign))}% Terkumpul</span>
                                            <span>{campaign.donor_count} Donatur</span>
                                        </div>
                                    </div>
                                    <button className="w-full bg-primary hover:bg-primary-dark active:bg-green-600 text-black font-bold py-3.5 rounded-full shadow-lg shadow-primary/25 transition-all flex items-center justify-center group" style={{ width: '100%', backgroundColor: 'var(--color-primary)', border: 'none', color: '#000', fontWeight: 700, padding: '0.875rem', borderRadius: 'var(--radius-full)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: '1rem' }}>
                                        <span>DONASI SEKARANG</span>
                                        <span className="material-icons-round ml-2 text-lg transform group-hover:translate-x-1 transition-transform" style={{ marginLeft: '0.5rem', fontSize: '1.25rem' }}>arrow_forward</span>
                                    </button>
                                </div>
                            </Link>
                        </article>
                    ))
                )}
            </main>

            <BottomNav />
        </div>
    )
}
