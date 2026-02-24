import { useEffect, useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { formatCurrency } from '../data/campaigns'

export default function PaymentStatus() {
    const { status } = useParams()
    const navigate = useNavigate()
    const [donation, setDonation] = useState(null)

    useEffect(() => {
        const data = sessionStorage.getItem('donationResult')
        if (data) {
            setDonation(JSON.parse(data))
        }
    }, [])

    const isSuccess = status === 'success'

    return (
        <div className="bg-background-light dark:bg-background-dark min-h-screen font-display antialiased flex flex-col p-0 relative overflow-x-hidden">
            {/* Background Confetti Pattern */}
            <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] pointer-events-none z-0" style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2313ec5b' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                backgroundSize: '60px 60px'
            }}></div>

            <main className="flex-1 max-w-md mx-auto w-full px-6 pt-16 pb-24 relative z-10" style={{ padding: '4rem 1.5rem 6rem' }}>
                <div className="flex flex-col items-center mb-8">
                    <div className="relative w-24 h-24 mb-4 flex items-center justify-center">
                        <div className={`absolute inset-0 rounded-full blur-2xl opacity-40 animate-pulse ${isSuccess ? 'bg-primary' : 'bg-red-500'}`}></div>
                        <div className={`w-20 h-20 bg-gradient-to-br from-primary to-primary-dark rounded-full flex items-center justify-center shadow-xl border-4 border-white dark:border-[#152e1d] relative z-10 ${!isSuccess && 'from-red-500 to-red-700'}`}>
                            <span className="material-icons text-4xl text-white">{isSuccess ? 'emoji_events' : 'error_outline'}</span>
                        </div>
                        {isSuccess && (
                            <>
                                <span className="material-icons absolute -top-1 -right-2 text-yellow-400 text-xl animate-bounce">star</span>
                                <span className="material-icons absolute bottom-0 -left-2 text-yellow-400 text-sm animate-bounce" style={{ animationDelay: '0.2s' }}>star</span>
                            </>
                        )}
                    </div>
                    <h1 className="text-2xl font-bold text-neutral-900 dark:text-white text-center" style={{ fontSize: '1.5rem', fontWeight: 800 }}>
                        {isSuccess ? 'Alhamdulillah!' : 'Oops, Gagal!'}
                    </h1>
                    <p className="text-neutral-500 dark:text-neutral-400 text-sm font-medium text-center" style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                        {isSuccess ? 'Donasi Anda telah diterima' : 'Pembayaran Anda tidak dapat diproses'}
                    </p>
                </div>

                {isSuccess && donation && (
                    <>
                        {/* Certificate Card */}
                        <div className="w-full bg-white dark:bg-[#1a3522] rounded-3xl p-1 shadow-lg border border-neutral-100 dark:border-white/5 mb-6 relative overflow-hidden group transform hover:scale-[1.01] transition-transform duration-300" style={{ backgroundColor: 'var(--bg-card)', borderRadius: '1.5rem', border: '1px solid var(--border-color)', marginBottom: '1.5rem' }}>
                            <div className="bg-background-light dark:bg-[#152e1d] rounded-[1.3rem] p-6 border border-dashed border-neutral-300 dark:border-white/10 relative overflow-hidden" style={{ borderRadius: '1.25rem', border: '1px dashed var(--border-color)', padding: '1.5rem' }}>
                                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-primary/20 to-transparent rounded-bl-full -mr-4 -mt-4"></div>
                                <div className="absolute bottom-0 left-0 w-16 h-16 bg-gradient-to-tr from-primary/10 to-transparent rounded-tr-full -ml-4 -mb-4"></div>

                                <div className="relative z-10 text-center">
                                    <p className="text-[10px] text-primary font-bold tracking-widest uppercase mb-4" style={{ color: 'var(--color-primary-dark)', letterSpacing: '0.15em', fontSize: '10px', fontWeight: 800, margin: '0 0 1.25rem' }}>CERTIFICATE OF GOODNESS</p>

                                    <div className="mb-6">
                                        <p className="text-xs text-neutral-500 dark:text-neutral-400 mb-1" style={{ fontSize: '0.75rem', color: 'var(--text-muted)', margin: '0 0 0.25rem' }}>Anda telah membantu</p>
                                        <h3 className="text-lg font-bold text-neutral-900 dark:text-white leading-tight" style={{ fontSize: '1.125rem', fontWeight: 800, margin: 0 }}>{donation.campaignTitle}</h3>
                                        <p className="text-[10px] text-neutral-400 dark:text-neutral-500 mt-1" style={{ fontSize: '10px', color: 'var(--text-muted)', margin: '0.25rem 0 0' }}>Bantuan telah disalurkan melalui KitaPeduli</p>
                                    </div>

                                    <div className="py-5 border-t border-b border-neutral-200 dark:border-white/10 my-4" style={{ borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)', padding: '1.25rem 0', margin: '1.25rem 0' }}>
                                        <p className="text-[10px] text-neutral-400 dark:text-neutral-500 uppercase tracking-wide mb-1" style={{ fontSize: '10px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', margin: '0 0 0.25rem' }}>Total Donasi</p>
                                        <div className="text-3xl font-black text-neutral-900 dark:text-white tracking-tight" style={{ fontSize: '2rem', fontWeight: 900, color: 'var(--text-primary)' }}>
                                            <span className="text-lg text-neutral-400 dark:text-neutral-500 font-bold align-top mt-1 inline-block mr-0.5" style={{ fontSize: '1.125rem', color: 'var(--text-muted)', verticalAlign: 'top', marginTop: '0.25rem', marginRight: '0.125rem' }}>Rp</span>
                                            {donation.amount.toLocaleString('id-ID')}
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-center gap-3 mt-2" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem' }}>
                                        <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center text-primary" style={{ width: '2.5rem', height: '2.5rem', backgroundColor: 'var(--color-primary-glow)', color: 'var(--color-primary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                            <span className="material-icons text-xl">favorite</span>
                                        </div>
                                        <div className="text-left">
                                            <p className="text-[10px] text-neutral-400 dark:text-neutral-500 italic leading-tight" style={{ fontSize: '10px', color: 'var(--text-muted)', fontStyle: 'italic', margin: 0, lineHeight: 1.4 }}>
                                                "Semoga menjadi amal jariyah<br />yang tak terputus pahalanya."
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Share Card */}
                        <div className="bg-gradient-to-r from-emerald-900 to-emerald-800 dark:from-emerald-950 dark:to-emerald-900 rounded-2xl p-5 mb-8 text-white shadow-xl relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #064e3b, #065f46)', borderRadius: '1rem', padding: '1.25rem', marginBottom: '2rem', position: 'relative', overflow: 'hidden', color: '#fff' }}>
                            <div className="absolute top-0 right-0 w-32 h-32 bg-white opacity-5 rounded-full -mr-10 -mt-10 blur-xl"></div>
                            <div className="relative z-10 flex flex-col items-center text-center">
                                <h3 className="font-bold text-lg mb-1" style={{ fontSize: '1.125rem', fontWeight: 700, margin: '0 0 0.25rem' }}>Ajak Teman Berbuat Baik</h3>
                                <p className="text-emerald-100 text-xs mb-4 max-w-[80%]" style={{ fontSize: '0.75rem', opacity: 0.8, color: '#d1fae5', margin: '0 0 1rem' }}>Bagikan kebaikan ini agar semakin banyak yang terbantu.</p>
                                <button className="w-full bg-white text-emerald-900 font-bold py-3.5 px-4 rounded-xl shadow-lg active:scale-95 transition-transform flex items-center justify-center gap-2 mb-3" style={{ width: '100%', backgroundColor: '#fff', color: '#064e3b', fontWeight: 700, padding: '0.875rem', borderRadius: '0.75rem', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                                    <span className="material-icons text-xl">share</span>
                                    Share Berita Baik
                                </button>
                                <div className="flex gap-2 w-full" style={{ display: 'flex', gap: '0.5rem', width: '100%' }}>
                                    <button className="flex-1 bg-white/10 hover:bg-white/20 py-2.5 rounded-lg border border-white/20 flex items-center justify-center transition-colors" style={{ flex: 1, backgroundColor: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', padding: '0.625rem', borderRadius: '0.5rem', cursor: 'pointer', color: '#fff' }}>
                                        <i className="fab fa-whatsapp text-lg"></i>
                                    </button>
                                    <button className="flex-1 bg-white/10 hover:bg-white/20 py-2.5 rounded-lg border border-white/20 flex items-center justify-center transition-colors" style={{ flex: 1, backgroundColor: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', padding: '0.625rem', borderRadius: '0.5rem', cursor: 'pointer', color: '#fff' }}>
                                        <i className="fab fa-instagram text-lg"></i>
                                    </button>
                                    <button className="flex-1 bg-white/10 hover:bg-white/20 py-2.5 rounded-lg border border-white/20 flex items-center justify-center transition-colors" style={{ flex: 1, backgroundColor: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', padding: '0.625rem', borderRadius: '0.5rem', cursor: 'pointer', color: '#fff' }}>
                                        <i className="fab fa-facebook text-lg"></i>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </>
                )}

                {!isSuccess && (
                    <div className="w-full bg-white dark:bg-[#1a3522] rounded-3xl p-8 shadow-lg border border-neutral-100 dark:border-white/5 mb-8 text-center" style={{ backgroundColor: 'var(--bg-card)', borderRadius: '1.5rem', padding: '2rem', marginBottom: '2rem', border: '1px solid var(--border-color)' }}>
                        <div className="w-16 h-16 bg-red-100 dark:bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                            <span className="material-icons text-red-500 text-3xl">sentiment_very_dissatisfied</span>
                        </div>
                        <h3 className="text-lg font-bold mb-2">Terjadi Gangguan</h3>
                        <p className="text-sm text-neutral-500 dark:text-neutral-400">
                            Silakan coba beberapa saat lagi atau gunakan metode pembayaran yang lain.
                        </p>
                    </div>
                )}

                <div className="space-y-4" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {isSuccess ? (
                        <>
                            <button className="w-full h-14 rounded-full border-2 border-primary/20 bg-background-light dark:bg-white/5 text-neutral-900 dark:text-white font-bold text-sm hover:bg-neutral-50 transition-colors focus:outline-none flex items-center justify-center gap-2" style={{ width: '100%', height: '3.5rem', borderRadius: 'var(--radius-full)', border: '2px solid var(--border-color)', backgroundColor: 'transparent', color: 'var(--text-primary)', fontWeight: 700, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                                <span className="material-icons text-lg">receipt_long</span>
                                Download Bukti Donasi
                            </button>
                            <button
                                onClick={() => navigate('/')}
                                className="w-full h-14 rounded-full text-neutral-500 dark:text-neutral-400 font-bold text-sm hover:text-primary transition-colors focus:outline-none"
                                style={{ width: '100%', height: '3.5rem', backgroundColor: 'transparent', border: 'none', color: 'var(--text-muted)', fontWeight: 700, cursor: 'pointer', fontSize: '0.875rem' }}
                            >
                                Kembali ke Beranda
                            </button>
                        </>
                    ) : (
                        <>
                            <button
                                onClick={() => navigate(-1)}
                                className="w-full h-14 rounded-full bg-primary text-black font-bold text-sm shadow-lg shadow-primary/25 flex items-center justify-center gap-2"
                                style={{ width: '100%', height: '3.5rem', backgroundColor: 'var(--color-primary)', border: 'none', color: '#000', fontWeight: 700, borderRadius: 'var(--radius-full)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
                            >
                                <span className="material-icons text-lg">refresh</span>
                                Coba Lagi
                            </button>
                            <button
                                onClick={() => navigate('/')}
                                className="w-full h-14 rounded-full border-2 border-neutral-200 dark:border-white/10 text-neutral-600 dark:text-neutral-400 font-bold text-sm flex items-center justify-center"
                                style={{ width: '100%', height: '3.5rem', backgroundColor: 'transparent', border: '2px solid var(--border-color)', borderRadius: 'var(--radius-full)', color: 'var(--text-muted)', fontWeight: 700, cursor: 'pointer' }}
                            >
                                Kembali ke Beranda
                            </button>
                        </>
                    )}
                </div>
            </main>
        </div>
    )
}
