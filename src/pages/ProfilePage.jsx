import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import BottomNav from '../components/BottomNav'

export default function ProfilePage() {
    const navigate = useNavigate()
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    return (
        <div className="bg-background-light dark:bg-background-dark font-display text-gray-800 dark:text-gray-100 antialiased min-h-screen flex flex-col relative overflow-hidden">
            {/* Islamic Pattern Overlay */}
            <div className="absolute inset-0 pointer-events-none z-0" style={{
                backgroundColor: 'transparent',
                backgroundImage: 'radial-gradient(#ec9213 1px, transparent 1px), radial-gradient(#ec9213 1px, transparent 1px)',
                backgroundPosition: '0 0, 20px 20px',
                backgroundSize: '40px 40px',
                opacity: 0.05
            }}></div>

            <main className="flex-1 relative z-10 overflow-y-auto pb-32 no-scrollbar">
                <div className="absolute top-6 right-6 z-50">
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="p-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-gray-800 dark:text-white hover:bg-white/20 transition-all"
                    >
                        <span className="material-icons-round">more_vert</span>
                    </button>

                    {isMenuOpen && (
                        <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-card-dark rounded-2xl shadow-xl border border-gray-100 dark:border-white/10 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                            {[
                                { label: 'Tentang Kami', icon: 'info' },
                                { label: 'Kebijakan Privasi', icon: 'security' },
                                { label: 'Kebijakan', icon: 'policy' },
                                { divider: true },
                                { label: 'Log Out', icon: 'logout', color: 'text-red-500', action: () => navigate('/login') }
                            ].map((item, i) => (
                                item.divider ? (
                                    <div key={i} className="h-px bg-gray-100 dark:bg-white/5 my-1" />
                                ) : (
                                    <button
                                        key={i}
                                        onClick={() => {
                                            item.action ? item.action() : setIsMenuOpen(false)
                                        }}
                                        className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium hover:bg-gray-50 dark:hover:bg-white/5 transition-colors ${item.color || 'text-gray-700 dark:text-gray-200'}`}
                                    >
                                        <span className="material-icons-round text-lg">{item.icon}</span>
                                        {item.label}
                                    </button>
                                )
                            ))}
                        </div>
                    )}
                </div>

                <header className="pt-12 pb-8 px-6 flex flex-col items-center text-center">
                    <div className="relative mb-4 group" style={{ position: 'relative', marginBottom: '1rem' }}>
                        <div className="absolute inset-0 bg-primary rounded-full blur-md opacity-20 group-hover:opacity-30 transition-opacity" style={{ position: 'absolute', inset: 0, backgroundColor: 'var(--color-primary)', borderRadius: '50%', filter: 'blur(8px)', opacity: 0.2 }}></div>
                        <img
                            alt="Donatur Profile"
                            className="w-28 h-28 rounded-full object-cover border-4 border-white dark:border-surface-dark shadow-xl relative z-10"
                            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200"
                            style={{ width: '7rem', height: '7rem', borderRadius: '50%', objectFit: 'cover', border: '4px solid #fff', position: 'relative', zIndex: 10, boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }}
                        />
                        <div className="absolute bottom-1 right-1 bg-green-500 w-5 h-5 rounded-full border-2 border-white dark:border-surface-dark z-20" style={{ position: 'absolute', bottom: '0.25rem', right: '0.25rem', backgroundColor: '#22c55e', width: '1.25rem', height: '1.25rem', borderRadius: '50%', border: '2px solid #fff', zIndex: 20 }}></div>
                    </div>

                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-1" style={{ fontSize: '1.5rem', fontWeight: 700 }}>Ahmad Fulan</h1>
                    <div className="flex items-center gap-2 mb-4" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary-dark" style={{ display: 'inline-flex', alignItems: 'center', px: '0.75rem', py: '0.25rem', borderRadius: 'var(--radius-full)', fontSize: '0.75rem', fontWeight: 600, backgroundColor: 'var(--color-primary-glow)', color: 'var(--color-primary-dark)' }}>
                            <span className="material-icons-round text-sm mr-1" style={{ fontSize: '0.875rem', marginRight: '0.25rem' }}>verified</span>
                            Pahlawan Kebaikan
                        </span>
                    </div>

                    <div className="w-full max-w-xs bg-white dark:bg-surface-dark rounded-3xl p-5 shadow-sm border border-gray-100 dark:border-white/5 flex flex-col gap-2" style={{ width: '100%', maxWidth: '20rem', backgroundColor: 'var(--bg-card)', borderRadius: '1.5rem', padding: '1.25rem', border: '1px solid var(--border-color)', boxShadow: '0 1px 3px rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <div className="flex justify-between items-center text-sm font-medium" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.875rem', fontWeight: 500 }}>
                            <span className="text-gray-500 dark:text-gray-400">Level 5</span>
                            <span className="text-primary" style={{ color: 'var(--color-primary-dark)' }}>Dermawan Sejati</span>
                        </div>
                        <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-2.5 overflow-hidden" style={{ width: '100%', backgroundColor: 'var(--bg-tertiary)', borderRadius: '9999px', height: '0.625rem', overflow: 'hidden' }}>
                            <div className="bg-primary h-2.5 rounded-full" style={{ width: '75%', height: '100%', backgroundColor: 'var(--color-primary)', borderRadius: '9999px' }}></div>
                        </div>
                        <p className="text-xs text-gray-400 text-left" style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textAlign: 'left' }}>500 poin lagi menuju Level 6</p>
                    </div>
                </header>

                <section className="px-5 mb-8">
                    <div className="bg-white dark:bg-surface-dark rounded-2xl shadow-lg border border-gray-100 dark:border-white/5 p-6 relative overflow-hidden" style={{ backgroundColor: 'var(--bg-card)', borderRadius: '1rem', padding: '1.5rem', border: '1px solid var(--border-color)', position: 'relative', overflow: 'hidden' }}>
                        <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/5 rounded-full blur-2xl" style={{ position: 'absolute', top: '-2.5rem', right: '-2.5rem', width: '8rem', height: '8rem', backgroundColor: 'var(--color-primary-glow)', opacity: 0.5, borderRadius: '50%', filter: 'blur(40px)' }}></div>
                        <h2 className="text-lg font-bold mb-6 flex items-center gap-2" style={{ fontSize: '1.125rem', fontWeight: 700, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <span className="material-icons-round text-primary" style={{ color: 'var(--color-primary)' }}>analytics</span>
                            Statistik Kebaikan
                        </h2>
                        <div className="grid grid-cols-3 gap-2 text-center" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem', textAlign: 'center' }}>
                            <div className="flex flex-col items-center px-1" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '0 0.25rem', borderRight: '1px solid var(--border-color)' }}>
                                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-2" style={{ width: '2.5rem', height: '2.5rem', borderRadius: '50%', backgroundColor: 'var(--color-primary-glow)', border: 'none', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '0.5rem' }}>
                                    <span className="material-icons-round">account_balance_wallet</span>
                                </div>
                                <span className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold mb-1" style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)', fontWeight: 600, marginBottom: '0.25rem' }}>Total Donasi</span>
                                <span className="text-sm font-bold text-gray-900 dark:text-white" style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--text-primary)' }}>Rp 12.5jt</span>
                            </div>
                            <div className="flex flex-col items-center px-1" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '0 0.25rem', borderRight: '1px solid var(--border-color)' }}>
                                <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center text-green-600 mb-2" style={{ width: '2.5rem', height: '2.5rem', borderRadius: '50%', backgroundColor: 'rgba(34, 197, 94, 0.1)', color: '#16a34a', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '0.5rem' }}>
                                    <span className="material-icons-round">mosque</span>
                                </div>
                                <span className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold mb-1" style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)', fontWeight: 600, marginBottom: '0.25rem' }}>Masjid</span>
                                <span className="text-sm font-bold text-gray-900 dark:text-white" style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--text-primary)' }}>15</span>
                            </div>
                            <div className="flex flex-col items-center px-1" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '0 0.25rem' }}>
                                <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-600 mb-2" style={{ width: '2.5rem', height: '2.5rem', borderRadius: '50%', backgroundColor: 'rgba(59, 130, 246, 0.1)', color: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '0.5rem' }}>
                                    <span className="material-icons-round">volunteer_activism</span>
                                </div>
                                <span className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold mb-1" style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)', fontWeight: 600, marginBottom: '0.25rem' }}>Panti</span>
                                <span className="text-sm font-bold text-gray-900 dark:text-white" style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--text-primary)' }}>8</span>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="px-5">
                    <div className="flex justify-between items-end mb-4" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '1rem' }}>
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white" style={{ fontSize: '1.125rem', fontWeight: 700 }}>Riwayat Donasi</h3>
                        <button className="text-sm text-primary font-medium" style={{ fontSize: '0.875rem', color: 'var(--color-primary-dark)', fontWeight: 500, backgroundColor: 'transparent', border: 'none', cursor: 'pointer' }}>Lihat Semua</button>
                    </div>

                    <div className="space-y-4" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {[
                            { title: 'Renovasi Masjid Al-Ikhlas', date: '20 Okt 2023', amount: 'Rp 500.000', img: 'https://images.unsplash.com/photo-1542810634-71277d95dcbb?auto=format&fit=crop&q=80&w=150' },
                            { title: 'Sedekah Jumat Berkah', date: '13 Okt 2023', amount: 'Rp 100.000', img: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=150' },
                            { title: 'Bantuan Yatim Piatu', date: '01 Okt 2023', amount: 'Rp 250.000', img: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=150' }
                        ].map((item, i) => (
                            <div key={i} className="bg-white dark:bg-surface-dark rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-white/5 flex gap-4 items-center" style={{ backgroundColor: 'var(--bg-card)', borderRadius: '1rem', padding: '1rem', border: '1px solid var(--border-color)', display: 'flex', gap: '1rem', alignItems: 'center' }}>
                                <div className="w-16 h-16 shrink-0 rounded-xl overflow-hidden" style={{ width: '4rem', height: '4rem', borderRadius: '0.75rem', overflow: 'hidden', flexShrink: 0 }}>
                                    <img alt={item.title} className="w-full h-full object-cover" src={item.img} />
                                </div>
                                <div className="flex-1 min-w-0" style={{ flex: 1, minWidth: 0 }}>
                                    <h4 className="text-sm font-bold text-gray-900 dark:text-white mb-1" style={{ fontSize: '0.875rem', fontWeight: 700, margin: '0 0 0.25rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.title}</h4>
                                    <div className="flex items-center text-xs text-gray-500 mb-2" style={{ display: 'flex', alignItems: 'center', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
                                        <span className="material-icons-round text-[12px] mr-1" style={{ fontSize: '12px', marginRight: '0.25rem' }}>event</span>
                                        {item.date}
                                    </div>
                                    <div className="flex items-center justify-between" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <span className="text-sm font-bold text-primary" style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--color-primary-dark)' }}>{item.amount}</span>
                                        <span className="px-2 py-0.5 rounded-full bg-green-100 text-green-700 text-[10px] font-bold uppercase tracking-wide" style={{ px: '0.5rem', py: '0.125rem', borderRadius: 'var(--radius-full)', backgroundColor: '#dcfce7', color: '#15803d', fontSize: '10px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.025em' }}>Berhasil</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-8 text-center px-8" style={{ marginTop: '2rem', textAlign: 'center', padding: '0 2rem' }}>
                        <p className="text-xs text-gray-400 italic" style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>"Tidak akan berkurang harta karena sedekah."<br />— HR. Muslim</p>
                    </div>
                </section>
            </main>

            <BottomNav />
        </div>
    )
}
