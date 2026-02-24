import { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { getCampaignById, formatCurrency, formatShortCurrency } from '../data/campaigns'

export default function CampaignDetail() {
    const { id } = useParams()
    const navigate = useNavigate()
    const campaign = getCampaignById(id)
    const [activeTab, setActiveTab] = useState('story')

    if (!campaign) {
        return (
            <div className="loading-container">
                <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>😕</div>
                    <div style={{ fontWeight: 700, marginBottom: '0.5rem' }}>Campaign tidak ditemukan</div>
                    <button className="btn btn-primary btn-md" onClick={() => navigate('/')}>
                        ← Kembali
                    </button>
                </div>
            </div>
        )
    }

    const progress = Math.min((campaign.collected_amount / campaign.target_amount) * 100, 100)

    const getAvatarInitial = (name) => {
        if (name === 'Hamba Allah') return '🤲'
        if (name === 'Orang Baik') return '💚'
        return name.charAt(0).toUpperCase()
    }

    return (
        <div className="bg-background-light dark:bg-background-dark text-gray-800 dark:text-gray-100 font-display antialiased pb-28 min-h-screen">
            {/* Top Navigation Overlay */}
            <nav className="fixed top-0 w-full z-50 bg-gradient-to-b from-black/60 to-transparent pt-10 pb-8 px-6 flex justify-between items-center text-white" style={{ position: 'fixed', top: 0, width: '100%', zIndex: 50, display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '2.5rem 1.5rem 2rem', color: '#fff', maxWidth: '480px', left: '50%', transform: 'translateX(-50%)' }}>
                <button
                    className="bg-white/20 backdrop-blur-md hover:bg-white/30 p-2 rounded-full transition-all active:scale-90"
                    style={{ border: 'none', cursor: 'pointer', display: 'flex', borderRadius: '50%', padding: '0.5rem', background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(12px)' }}
                    onClick={() => navigate(-1)}
                >
                    <span className="material-icons-round text-2xl">arrow_back</span>
                </button>
                <div className="flex gap-3" style={{ display: 'flex', gap: '0.75rem' }}>
                    <button
                        className="bg-white/20 backdrop-blur-md hover:bg-white/30 p-2 rounded-full transition-all active:scale-90"
                        style={{ border: 'none', cursor: 'pointer', display: 'flex', borderRadius: '50%', padding: '0.5rem', background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(12px)' }}
                    >
                        <span className="material-icons-round text-2xl">bookmark_border</span>
                    </button>
                    <button
                        className="bg-white/20 backdrop-blur-md hover:bg-white/30 p-2 rounded-full transition-all active:scale-90"
                        style={{ border: 'none', cursor: 'pointer', display: 'flex', borderRadius: '50%', padding: '0.5rem', background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(12px)' }}
                    >
                        <span className="material-icons-round text-2xl">share</span>
                    </button>
                </div>
            </nav>

            {/* Hero Section */}
            <header className="relative w-full h-[45vh] bg-green-900 overflow-hidden" style={{ position: 'relative', width: '100%', height: '45vh', overflow: 'hidden', borderBottomLeftRadius: '1.5rem', borderBottomRightRadius: '1.5rem' }}>
                <img
                    alt={campaign.title}
                    className="w-full h-full object-cover"
                    src={campaign.image}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6" style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.2) 50%, transparent 100%)', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: '1.5rem' }}>
                    <div className="flex items-center gap-2 mb-2" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                        <span className="px-3 py-1 bg-primary text-black text-xs font-bold rounded-full uppercase tracking-wider" style={{ backgroundColor: 'var(--color-primary)', color: '#000', padding: '0.25rem 0.75rem', fontSize: '0.7rem', fontWeight: 800, borderRadius: 'var(--radius-full)', letterSpacing: '0.05em' }}>MENDESAK</span>
                        <span className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-xs font-medium rounded-full" style={{ background: 'rgba(255,255,255,0.2)', backdropFilter: 'blur(4px)', color: '#fff', padding: '0.25rem 0.75rem', fontSize: '0.7rem', fontWeight: 500, borderRadius: 'var(--radius-full)' }}>{campaign.category}</span>
                    </div>
                    <h1 className="text-2xl font-bold text-white leading-tight mb-2" style={{ fontSize: '1.5rem', fontWeight: 700, color: '#fff', margin: 0, marginBottom: '0.5rem', lineHeight: 1.2 }}>{campaign.title}</h1>
                    <div className="flex items-center text-gray-300 text-sm gap-1" style={{ display: 'flex', alignItems: 'center', color: '#d1d5db', fontSize: '0.875rem', gap: '0.25rem' }}>
                        <span className="material-icons-round text-base" style={{ fontSize: '1rem' }}>location_on</span>
                        <span>{campaign.area}</span>
                    </div>
                </div>
            </header>

            {/* Organizer & Verification */}
            <div className="px-6 py-4 flex items-center justify-between border-b border-gray-100 dark:border-white/5" style={{ padding: '1rem 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)' }}>
                <div className="flex items-center gap-3" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold overflow-hidden" style={{ width: '2.5rem', height: '2.5rem', borderRadius: '50%', backgroundColor: 'var(--color-primary-glow)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-primary-dark)', fontWeight: 700, border: '2px solid var(--color-primary-glow)' }}>
                        {getAvatarInitial(campaign.organization)}
                    </div>
                    <div>
                        <div className="flex items-center gap-1" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                            <p className="font-semibold text-sm dark:text-white" style={{ fontSize: '0.875rem', fontWeight: 600, margin: 0 }}>{campaign.organization}</p>
                            {campaign.verified && <span className="material-icons-round text-primary text-sm" title="Terverifikasi" style={{ color: 'var(--color-primary)', fontSize: '1rem' }}>verified</span>}
                        </div>
                        <p className="text-xs text-gray-500 dark:text-gray-400" style={{ fontSize: '0.75rem', color: 'var(--text-muted)', margin: 0 }}>Penggalang Dana Terverifikasi</p>
                    </div>
                </div>
                <button className="text-primary text-sm font-semibold hover:text-primary/80 transition-colors" style={{ background: 'none', border: 'none', color: 'var(--color-primary-dark)', fontSize: '0.875rem', fontWeight: 600, cursor: 'pointer' }}>Hubungi</button>
            </div>

            {/* Progress Card */}
            <div className="px-6 py-2" style={{ padding: '0.5rem 1.5rem' }}>
                <div className="bg-white dark:bg-white/5 rounded-2xl p-5 shadow-card dark:shadow-none border border-gray-100 dark:border-white/5 mt-4 relative overflow-hidden" style={{ backgroundColor: 'var(--bg-card)', padding: '1.25rem', borderRadius: '1rem', border: '1px solid var(--border-color)', boxShadow: '0 4px 20px rgba(19, 236, 91, 0.08)', position: 'relative', overflow: 'hidden', marginTop: '1rem' }}>
                    {/* Decorative background blob */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-10 -mt-10 blur-2xl" style={{ position: 'absolute', top: '-2.5rem', right: '-2.5rem', width: '8rem', height: '8rem', backgroundColor: 'var(--color-primary-glow)', borderRadius: '50%', filter: 'blur(40px)', opacity: 0.5 }}></div>

                    <div className="flex justify-between items-end mb-2 relative z-10" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '0.5rem', position: 'relative', zIndex: 1 }}>
                        <div>
                            <p className="text-3xl font-bold" style={{ fontSize: '1.875rem', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>{formatShortCurrency(campaign.collected_amount)}</p>
                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1" style={{ fontSize: '0.75rem', color: 'var(--text-muted)', margin: 0, marginTop: '0.25rem' }}>
                                terkumpul dari <span className="font-medium" style={{ fontWeight: 500 }}>{formatCurrency(campaign.target_amount)}</span>
                            </p>
                        </div>
                        <div className="text-right">
                            <p className="text-primary font-bold text-lg" style={{ color: 'var(--color-primary)', fontWeight: 700, fontSize: '1.125rem', margin: 0 }}>{Math.round(progress)}%</p>
                        </div>
                    </div>

                    <div className="h-3 w-full bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden mb-4 relative z-10" style={{ height: '0.75rem', width: '100%', backgroundColor: 'var(--bg-tertiary)', borderRadius: 'var(--radius-full)', overflow: 'hidden', marginBottom: '1rem', position: 'relative', zIndex: 1 }}>
                        <div className="h-full bg-primary rounded-full transition-all duration-700" style={{ height: '100%', backgroundColor: 'var(--color-primary)', width: `${progress}%`, borderRadius: 'var(--radius-full)' }}></div>
                    </div>

                    <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 relative z-10" style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)', position: 'relative', zIndex: 1 }}>
                        <div className="flex items-center gap-1" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                            <span className="material-icons-round text-base" style={{ fontSize: '1rem' }}>people</span>
                            <span>{campaign.donor_count} Donatur</span>
                        </div>
                        <div className="flex items-center gap-1" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                            <span className="material-icons-round text-base" style={{ fontSize: '1rem' }}>timer</span>
                            <span>{campaign.days_left ? `${campaign.days_left} Hari lagi` : 'Unlimited'}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Tab Navigation */}
            <div className="sticky top-0 z-40 bg-background-light dark:bg-background-dark pt-4 pb-2 px-6 border-b border-gray-100 dark:border-white/5" style={{ position: 'sticky', top: 0, zIndex: 40, backgroundColor: 'var(--bg-light)', display: 'flex', padding: '1rem 1.5rem 0.5rem', borderBottom: '1px solid var(--border-color)', gap: '1.5rem' }}>
                <button
                    className={`pb-3 text-sm font-semibold transition-colors relative ${activeTab === 'story' ? 'text-primary' : 'text-gray-500'}`}
                    style={{ background: 'none', border: 'none', padding: '0 0 0.75rem', cursor: 'pointer', fontSize: '0.875rem', fontWeight: activeTab === 'story' ? 700 : 500, color: activeTab === 'story' ? 'var(--color-primary-dark)' : 'var(--text-muted)' }}
                    onClick={() => setActiveTab('story')}
                >
                    Cerita
                    {activeTab === 'story' && <div className="absolute bottom-0 left-0 w-full h-1 bg-primary rounded-full" style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', height: '3px', backgroundColor: 'var(--color-primary)', borderRadius: '99px' }} />}
                </button>
                <button
                    className={`pb-3 text-sm font-semibold transition-colors relative ${activeTab === 'updates' ? 'text-primary' : 'text-gray-500'}`}
                    style={{ background: 'none', border: 'none', padding: '0 0 0.75rem', cursor: 'pointer', fontSize: '0.875rem', fontWeight: activeTab === 'updates' ? 700 : 500, color: activeTab === 'updates' ? 'var(--color-primary-dark)' : 'var(--text-muted)' }}
                    onClick={() => setActiveTab('updates')}
                >
                    Update
                    <span className="ml-1 px-1.5 py-0.5 bg-primary/20 text-[10px] rounded-full" style={{ marginLeft: '0.25rem', padding: '0.1rem 0.4rem', backgroundColor: 'var(--color-primary-glow)', fontSize: '0.65rem', borderRadius: '10px' }}>{campaign.updates.length}</span>
                    {activeTab === 'updates' && <div className="absolute bottom-0 left-0 w-full h-1 bg-primary rounded-full" style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', height: '3px', backgroundColor: 'var(--color-primary)', borderRadius: '99px' }} />}
                </button>
                <button
                    className={`pb-3 text-sm font-semibold transition-colors relative ${activeTab === 'comments' ? 'text-primary' : 'text-gray-500'}`}
                    style={{ background: 'none', border: 'none', padding: '0 0 0.75rem', cursor: 'pointer', fontSize: '0.875rem', fontWeight: activeTab === 'comments' ? 700 : 500, color: activeTab === 'comments' ? 'var(--color-primary-dark)' : 'var(--text-muted)' }}
                    onClick={() => setActiveTab('comments')}
                >
                    Donatur
                    {activeTab === 'comments' && <div className="absolute bottom-0 left-0 w-full h-1 bg-primary rounded-full" style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', height: '3px', backgroundColor: 'var(--color-primary)', borderRadius: '99px' }} />}
                </button>
            </div>

            {/* Tab Content */}
            <main className="px-6 py-6" style={{ padding: '1.5rem' }}>
                {activeTab === 'story' && (
                    <section className="animate-fadeIn">
                        <h2 className="text-lg font-bold mb-4 dark:text-white" style={{ fontSize: '1.125rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--text-primary)' }}>📖 Cerita Penggalangan Dana</h2>
                        <div className="prose prose-sm dark:prose-invert text-gray-600 dark:text-gray-300 leading-relaxed" style={{ color: 'var(--text-muted)', lineHeight: 1.6, fontSize: '0.875rem' }}>
                            {campaign.story.split('\n\n').map((paragraph, i) => (
                                <p key={i} style={{ marginBottom: '1rem' }}>{paragraph}</p>
                            ))}
                        </div>
                    </section>
                )}

                {activeTab === 'updates' && (
                    <section className="animate-fadeIn space-y-6" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        {campaign.updates.length === 0 ? (
                            <div style={{ textAlign: 'center', padding: '3rem 0' }}>
                                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📢</div>
                                <p style={{ color: 'var(--text-muted)' }}>Belum ada update terbaru</p>
                            </div>
                        ) : (
                            campaign.updates.map((update, i) => (
                                <div key={i} className="relative pl-6 border-l-2 border-primary/30" style={{ position: 'relative', paddingLeft: '1.5rem', borderLeft: '2px solid var(--color-primary-glow)' }}>
                                    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary border-4 border-background-light" style={{ position: 'absolute', left: '-9px', top: 0, width: '1rem', height: '1rem', borderRadius: '50%', backgroundColor: 'var(--color-primary)', border: '4px solid var(--bg-light)' }}></div>
                                    <div className="text-xs font-bold text-primary mb-1" style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--color-primary)', marginBottom: '0.25rem' }}>{update.date}</div>
                                    <div className="bg-white dark:bg-white/5 p-4 rounded-xl border border-gray-100 dark:border-white/5" style={{ backgroundColor: 'var(--bg-card)', padding: '1rem', borderRadius: '0.75rem', border: '1px solid var(--border-color)' }}>
                                        <p style={{ margin: 0, fontSize: '0.875rem', lineHeight: 1.5 }}>{update.text}</p>
                                    </div>
                                </div>
                            ))
                        )}
                    </section>
                )}

                {activeTab === 'comments' && (
                    <section className="animate-fadeIn space-y-4" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <h2 className="text-lg font-bold mb-2 dark:text-white" style={{ fontSize: '1.125rem', fontWeight: 700, marginBottom: '0.5rem' }}>Doa-doa Donatur</h2>
                        {campaign.comments.length === 0 ? (
                            <div style={{ textAlign: 'center', padding: '3rem 0' }}>
                                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>💬</div>
                                <p style={{ color: 'var(--text-muted)' }}>Belum ada doa hari ini</p>
                            </div>
                        ) : (
                            campaign.comments.map((comment, i) => (
                                <div key={i} className="flex gap-3" style={{ display: 'flex', gap: '0.75rem' }}>
                                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-sm" style={{ flexShrink: 0, width: '2.5rem', height: '2.5rem', borderRadius: '50%', backgroundColor: 'var(--color-primary-glow)', color: 'var(--color-primary-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '0.875rem' }}>
                                        {getAvatarInitial(comment.name)}
                                    </div>
                                    <div style={{ flex: 1 }}>
                                        <div className="flex items-center gap-2 mb-0.5" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.125rem' }}>
                                            <span className="font-semibold text-sm dark:text-white" style={{ fontWeight: 600, fontSize: '0.875rem' }}>{comment.name}</span>
                                            <span className="text-xs text-gray-400" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>• {comment.time}</span>
                                        </div>
                                        <p className="text-xs font-medium text-primary mb-1" style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--color-primary)', marginBottom: '0.25rem' }}>Berdonasi {formatCurrency(comment.amount)}</p>
                                        {comment.message && (
                                            <p className="text-sm text-gray-600 dark:text-gray-300 bg-white dark:bg-white/5 p-3 rounded-tr-xl rounded-b-xl border border-gray-100 dark:border-white/5" style={{ fontSize: '0.875rem', color: 'var(--text-muted)', backgroundColor: 'var(--bg-card)', padding: '0.75rem', borderRadius: '0 0.75rem 0.75rem 0.75rem', border: '1px solid var(--border-color)', margin: 0 }}>
                                                {comment.message}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            ))
                        )}
                    </section>
                )}
            </main>

            {/* Sticky Bottom Action Bar */}
            <div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-background-dark border-t border-gray-100 dark:border-white/5 p-4 pb-8 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] z-50" style={{ position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: '480px', backgroundColor: 'var(--bg-card)', borderTop: '1px solid var(--border-color)', padding: '1rem 1.5rem 2rem', boxShadow: '0 -4px 20px rgba(0,0,0,0.05)', zIndex: 50 }}>
                <Link
                    to={`/donate/${campaign.id}`}
                    className="w-full bg-primary hover:bg-primary/90 active:scale-[0.98] transition-all duration-200 text-black font-bold text-lg py-4 rounded-full shadow-lg shadow-primary/25 flex justify-center items-center gap-2"
                    style={{ textDecoration: 'none', width: '100%', backgroundColor: 'var(--color-primary)', color: '#000', fontWeight: 700, fontSize: '1.125rem', padding: '1rem', borderRadius: 'var(--radius-full)', border: 'none', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', boxShadow: '0 8px 30px rgba(19, 236, 91, 0.25)' }}
                >
                    <span>Donasi Sekarang</span>
                    <span className="material-icons-round text-xl">favorite</span>
                </Link>
            </div>
        </div>
    )
}
