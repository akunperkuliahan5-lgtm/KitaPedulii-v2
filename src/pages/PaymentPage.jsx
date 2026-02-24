import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { formatCurrency } from '../data/campaigns'

export default function PaymentPage() {
    const navigate = useNavigate()
    const [donation, setDonation] = useState(null)
    const [timeLeft, setTimeLeft] = useState(30 * 60) // 30 minutes in seconds
    const [copied, setCopied] = useState(false)
    const [expired, setExpired] = useState(false)
    const timerRef = useRef(null)

    // Demo VA number
    const vaNumber = '8801 0088 1234 5678'
    const bankName = 'Bank BSI'

    useEffect(() => {
        const data = sessionStorage.getItem('pendingDonation')
        if (!data) {
            navigate('/')
            return
        }
        setDonation(JSON.parse(data))
    }, [navigate])

    // Countdown timer
    useEffect(() => {
        if (expired) return

        timerRef.current = setInterval(() => {
            setTimeLeft(prev => {
                if (prev <= 1) {
                    clearInterval(timerRef.current)
                    setExpired(true)
                    return 0
                }
                return prev - 1
            })
        }, 1000)

        return () => clearInterval(timerRef.current)
    }, [expired])

    const formatTime = (seconds) => {
        const m = Math.floor(seconds / 60)
        const s = seconds % 60
        return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`
    }

    const handleCopy = (text) => {
        navigator.clipboard.writeText(text.replace(/\s/g, ''))
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    const handleSimulateSuccess = () => {
        sessionStorage.setItem('donationResult', JSON.stringify({
            ...donation,
            status: 'success',
            transactionId: 'TRX' + Date.now().toString(36).toUpperCase(),
        }))
        navigate('/status/success')
    }

    const handleSimulateFailed = () => {
        sessionStorage.setItem('donationResult', JSON.stringify({
            ...donation,
            status: 'failed',
        }))
        navigate('/status/failed')
    }

    if (!donation) {
        return <div className="loading-container"><div className="spinner" /></div>
    }

    const isQRIS = donation.paymentMethod === 'qris'

    return (
        <div className="bg-background-light dark:bg-background-dark font-display text-gray-800 dark:text-gray-100 antialiased min-h-screen pb-32">
            {/* Header */}
            <header className="sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800" style={{ position: 'sticky', top: 0, zIndex: 50, backgroundColor: 'rgba(255, 255, 255, 0.8)', backdropFilter: 'blur(12px)', borderBottom: '1px solid var(--border-color)', height: '4rem', display: 'flex', alignItems: 'center', padding: '0 1rem' }}>
                <div className="w-full max-w-md mx-auto flex items-center justify-between">
                    <button
                        className="p-2 rounded-full hover:bg-gray-100 transition-colors"
                        onClick={() => navigate(-1)}
                        style={{ border: 'none', background: 'none', cursor: 'pointer', display: 'flex' }}
                    >
                        <span className="material-icons-round text-2xl">close</span>
                    </button>
                    <h1 className="text-lg font-semibold" style={{ fontSize: '1.125rem', fontWeight: 600 }}>Pembayaran</h1>
                    <button className="p-2 rounded-full hover:bg-gray-100 transition-colors" style={{ border: 'none', background: 'none', cursor: 'pointer', display: 'flex' }}>
                        <span className="material-icons-round text-2xl text-gray-400">help_outline</span>
                    </button>
                </div>
            </header>

            <main className="max-w-md mx-auto px-6 pb-24" style={{ padding: '0 1.5rem 6rem' }}>
                {/* Timer & Status Section */}
                <div className="flex flex-col items-center mt-6 mb-8 text-center" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '1.5rem', marginBottom: '2rem', textAlign: 'center' }}>
                    <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-4 ${expired ? 'bg-red-100 text-red-700' : 'bg-orange-100 text-orange-700'}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.375rem 1rem', borderRadius: 'var(--radius-full)', backgroundColor: expired ? '#fee2e2' : '#ffedd5', color: expired ? '#b91c1c' : '#c2410c', marginBottom: '1rem' }}>
                        <span className="material-icons-round text-sm" style={{ fontSize: '0.875rem' }}>{expired ? 'error_outline' : 'hourglass_empty'}</span>
                        <span className="text-xs font-semibold uppercase tracking-wide" style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.025em' }}>
                            {expired ? 'Expired' : 'Menunggu Pembayaran'}
                        </span>
                    </div>
                    <div className="text-4xl font-bold tabular-nums tracking-tight text-gray-900 dark:text-white mb-1" style={{ fontSize: '2.25rem', fontWeight: 700, fontVariantNumeric: 'tabular-nums', letterSpacing: '-0.025em', marginBottom: '0.25rem', color: 'var(--text-primary)' }}>
                        {formatTime(timeLeft)}
                    </div>
                    <p className="text-sm text-gray-500 dark:text-gray-400" style={{ fontSize: '0.875rem', color: 'var(--text-muted)', margin: 0 }}>
                        Batas Akhir: <span className="font-medium" style={{ fontWeight: 500 }}>Hari Ini, {new Date(donation.timestamp + (30 * 60 * 1000)).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    </p>
                </div>

                {/* Total Amount Card */}
                <div className="bg-white dark:bg-[#1c3a26] border border-gray-100 dark:border-white/5 rounded-xl p-5 shadow-sm mb-6 flex justify-between items-center relative overflow-hidden group" style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '0.75rem', padding: '1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'relative', overflow: 'hidden', marginBottom: '1.5rem' }}>
                    <div className="absolute -right-4 -top-4 w-20 h-20 bg-primary/10 rounded-full blur-2xl group-hover:bg-primary/20 transition-all duration-500" style={{ position: 'absolute', right: '-1rem', top: '-1rem', width: '5rem', height: '5rem', backgroundColor: 'var(--color-primary-glow)', borderRadius: '50%', filter: 'blur(40px)' }}></div>
                    <div style={{ position: 'relative', zIndex: 1 }}>
                        <p className="text-xs text-gray-500 dark:text-gray-400 font-medium mb-1 uppercase tracking-wider" style={{ fontSize: '0.75rem', fontWeight: 500, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>Total Donasi</p>
                        <p className="text-2xl font-bold" style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>{formatCurrency(donation.amount)}</p>
                    </div>
                    <button className="text-xs font-semibold text-primary hover:text-green-600 transition-colors" style={{ position: 'relative', zIndex: 1, backgroundColor: 'transparent', border: 'none', color: 'var(--color-primary)', fontWeight: 600, fontSize: '0.75rem', cursor: 'pointer' }}>
                        Detail <span className="material-icons-round text-sm align-middle">chevron_right</span>
                    </button>
                </div>

                {/* QRIS / VA Section */}
                {isQRIS ? (
                    <div className="bg-white dark:bg-[#1c3a26] border border-gray-200 dark:border-white/10 rounded-2xl p-6 flex flex-col items-center shadow-sm relative mb-6" style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '1rem', padding: '1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <div className="w-full flex justify-between items-center mb-6" style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                            <img alt="QRIS Logo" className="h-6 object-contain grayscale opacity-80" data-alt="QRIS payment system logo" src="https://upload.wikimedia.org/wikipedia/commons/a/a2/Logo_QRIS.svg" style={{ height: '1.5rem', objectFit: 'contain' }} />
                            <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)' }}>GPN</div>
                        </div>
                        <div className="relative w-full aspect-square max-w-[240px] bg-white p-2 rounded-xl border border-gray-100 shadow-inner mb-4" style={{ position: 'relative', width: '100%', maxWidth: '240px', aspectPadding: '1/1', backgroundColor: '#fff', padding: '0.5rem', borderRadius: '0.75rem', border: '1px solid #f1f5f9', marginBottom: '1rem' }}>
                            <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
                                <rect width="200" height="200" fill="white" />
                                <rect x="10" y="10" width="50" height="50" rx="4" fill="none" stroke="#000" strokeWidth="8" />
                                <rect x="20" y="20" width="30" height="30" rx="2" fill="#000" />
                                <rect x="140" y="10" width="50" height="50" rx="4" fill="none" stroke="#000" strokeWidth="8" />
                                <rect x="150" y="20" width="30" height="30" rx="2" fill="#000" />
                                <rect x="10" y="140" width="50" height="50" rx="4" fill="none" stroke="#000" strokeWidth="8" />
                                <rect x="20" y="150" width="30" height="30" rx="2" fill="#000" />
                                {[70, 80, 90, 100, 110, 120].map(x =>
                                    [10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120, 130, 140, 150, 160, 170, 180].map(y => {
                                        const show = (x * y * 7 + x * 3 + y * 5) % 3 !== 0
                                        return show ? <rect key={`${x}-${y}`} x={x} y={y} width="8" height="8" fill="#000" rx="1" /> : null
                                    })
                                )}
                                <circle cx="100" cy="100" r="18" fill="white" stroke="var(--color-primary)" strokeWidth="3" />
                                <text x="100" y="106" textAnchor="middle" fontSize="16" fill="var(--color-primary)">🤲</text>
                            </svg>
                            <div className="absolute -top-2 -left-2 w-6 h-6 border-t-4 border-l-4 border-primary rounded-tl-lg" style={{ position: 'absolute', top: '-0.5rem', left: '-0.5rem', width: '1.5rem', height: '1.5rem', borderTop: '4px solid var(--color-primary)', borderLeft: '4px solid var(--color-primary)', borderTopLeftRadius: '0.5rem' }}></div>
                            <div className="absolute -top-2 -right-2 w-6 h-6 border-t-4 border-r-4 border-primary rounded-tr-lg" style={{ position: 'absolute', top: '-0.5rem', right: '-0.5rem', width: '1.5rem', height: '1.5rem', borderTop: '4px solid var(--color-primary)', borderRight: '4px solid var(--color-primary)', borderTopRightRadius: '0.5rem' }}></div>
                            <div className="absolute -bottom-2 -left-2 w-6 h-6 border-b-4 border-l-4 border-primary rounded-bl-lg" style={{ position: 'absolute', bottom: '-0.5rem', left: '-0.5rem', width: '1.5rem', height: '1.5rem', borderBottom: '4px solid var(--color-primary)', borderLeft: '4px solid var(--color-primary)', borderBottomLeftRadius: '0.5rem' }}></div>
                            <div className="absolute -bottom-2 -right-2 w-6 h-6 border-b-4 border-r-4 border-primary rounded-br-lg" style={{ position: 'absolute', bottom: '-0.5rem', right: '-0.5rem', width: '1.5rem', height: '1.5rem', borderBottom: '4px solid var(--color-primary)', borderRight: '4px solid var(--color-primary)', borderBottomRightRadius: '0.5rem' }}></div>
                        </div>
                        <div className="flex gap-3 w-full mt-2" style={{ display: 'flex', gap: '0.75rem', width: '100%', marginTop: '0.5rem' }}>
                            <button className="flex-1 py-3 px-4 rounded-xl border border-gray-200 text-sm font-medium text-gray-700 flex items-center justify-center gap-2 transition-colors" style={{ flex: 1, padding: '0.75rem', borderRadius: '0.75rem', border: '1px solid var(--border-color)', backgroundColor: 'transparent', fontSize: '0.875rem', fontWeight: 500, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                                <span className="material-icons-round text-lg">download</span> Simpan
                            </button>
                            <button className="flex-1 py-3 px-4 rounded-xl border border-gray-200 text-sm font-medium text-gray-700 flex items-center justify-center gap-2 transition-colors" style={{ flex: 1, padding: '0.75rem', borderRadius: '0.75rem', border: '1px solid var(--border-color)', backgroundColor: 'transparent', fontSize: '0.875rem', fontWeight: 500, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                                <span className="material-icons-round text-lg">share</span> Bagikan
                            </button>
                        </div>
                    </div>
                ) : (
                    /* Virtual Account Layout */
                    <div className="bg-white dark:bg-[#1c3a26] border border-gray-200 dark:border-white/10 rounded-2xl p-6 mb-6" style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '1rem', padding: '1.5rem', marginBottom: '1.5rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
                            <div style={{ width: '2.5rem', height: '2.5rem', backgroundColor: 'var(--bg-tertiary)', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <span className="material-icons-round text-2xl">account_balance</span>
                            </div>
                            <div>
                                <div style={{ fontSize: '0.875rem', fontWeight: 700 }}>{bankName}</div>
                                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Virtual Account</div>
                            </div>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'var(--bg-tertiary)', padding: '1rem', borderRadius: '0.75rem' }}>
                            <div style={{ fontSize: '1.125rem', fontWeight: 700, letterSpacing: '0.05em' }}>{vaNumber}</div>
                            <button
                                onClick={() => handleCopy(vaNumber)}
                                style={{ backgroundColor: 'transparent', border: 'none', color: 'var(--color-primary-dark)', fontWeight: 600, fontSize: '0.75rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.25rem' }}
                            >
                                <span className="material-icons-round text-sm">{copied ? 'check' : 'content_copy'}</span>
                                {copied ? 'Copied' : 'Salin'}
                            </button>
                        </div>
                        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.75rem', margin: '0.75rem 0 0' }}>
                            Atas Nama: <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>KITA PEDULI - {donation.donorName}</span>
                        </p>
                    </div>
                )}

                <div className="flex items-start gap-3 p-4 rounded-xl bg-primary/10 border border-primary/20 mb-8" style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', padding: '1rem', borderRadius: '0.75rem', backgroundColor: 'var(--color-primary-glow)', border: '1px solid var(--color-primary-glow)', marginBottom: '2rem' }}>
                    <span className="material-icons-round text-primary mt-0.5" style={{ color: 'var(--color-primary)', marginTop: '0.125rem' }}>verified_user</span>
                    <div>
                        <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-1" style={{ fontSize: '0.875rem', fontWeight: 600, margin: 0, marginBottom: '0.25rem' }}>Verifikasi Otomatis</h3>
                        <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed" style={{ fontSize: '0.75rem', color: 'var(--text-muted)', margin: 0, lineHeight: 1.5 }}>
                            Sistem akan memverifikasi pembayaran Anda secara otomatis. Tidak perlu kirim bukti transfer.
                        </p>
                    </div>
                </div>

                {/* Instructions */}
                <div>
                    <h3 className="text-sm font-semibold mb-4" style={{ fontSize: '0.875rem', fontWeight: 600, marginBottom: '1rem' }}>Cara Pembayaran</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', position: 'relative', paddingLeft: '1rem' }}>
                        <div style={{ position: 'absolute', left: '0.35rem', top: '0', bottom: '0', width: '1px', backgroundColor: 'var(--border-color)' }}></div>

                        {[
                            { title: 'Buka Aplikasi E-Wallet / Banking', desc: 'Buka aplikasi seperti GoPay, OVO, Dana, BCA Mobile, atau BSI Mobile.' },
                            { title: isQRIS ? 'Pilih Menu Scan QR' : 'Pilih Menu Transfer VA', desc: isQRIS ? 'Arahkan kamera ke kode QR di atas atau upload gambar QR yang disimpan.' : 'Masukkan nomor Virtual Account yang tertera di atas.' },
                            { title: 'Konfirmasi & Bayar', desc: 'Periksa nama merchant dan nominal, lalu masukkan PIN Anda.' }
                        ].map((step, i) => (
                            <div key={i} style={{ position: 'relative', paddingLeft: '1.5rem' }}>
                                <div style={{ position: 'absolute', left: '-1.15rem', top: '0', width: '1.25rem', height: '1.25rem', borderRadius: '50%', backgroundColor: 'var(--color-primary-glow)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid var(--bg-light)', zIndex: 1 }}>
                                    <span style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--color-primary-dark)' }}>{i + 1}</span>
                                </div>
                                <h4 style={{ fontSize: '0.875rem', fontWeight: 600, margin: 0, marginBottom: '0.25rem' }}>{step.title}</h4>
                                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', margin: 0 }}>{step.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Manual Confirmation (Demo/Fallback) */}
                <div style={{ marginTop: '3rem', marginBottom: '2rem' }}>
                    <h3 className="text-sm font-semibold mb-4" style={{ fontSize: '0.875rem', fontWeight: 600, marginBottom: '1rem' }}>Saran & Bantuan</h3>
                    <div style={{ border: '2px dashed var(--border-color)', borderRadius: '1rem', padding: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--bg-tertiary)' }}>
                        <span className="material-icons-round text-3xl text-gray-400 mb-2" style={{ fontSize: '2rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>cloud_upload</span>
                        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textAlign: 'center', marginBottom: '1rem' }}>Unggah bukti transfer jika sistem belum memverifikasi donasi Anda</p>
                        <button style={{ backgroundColor: '#fff', border: '1px solid var(--border-color)', padding: '0.625rem 1.25rem', borderRadius: 'var(--radius-full)', fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer' }}>Unggah Bukti Transfer</button>
                    </div>
                </div>

                {/* Demo Hidden Simulation Buttons */}
                <div style={{ marginTop: '2rem', display: 'flex', gap: '0.5rem' }}>
                    <button onClick={handleSimulateSuccess} style={{ flex: 1, padding: '0.5rem', opacity: 0.1, fontSize: '0.6rem' }}>Sim Success</button>
                    <button onClick={handleSimulateFailed} style={{ flex: 1, padding: '0.5rem', opacity: 0.1, fontSize: '0.6rem' }}>Sim Failed</button>
                </div>
            </main>

            {/* Sticky Footer */}
            <div className="fixed bottom-0 left-0 right-0 p-6 bg-white border-t border-gray-100 z-50" style={{ position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: '480px', backgroundColor: '#fff', borderTop: '1px solid var(--border-color)', padding: '1.5rem', zIndex: 50 }}>
                <button
                    onClick={handleSimulateSuccess} // For demo purposes, checking status simulates success
                    className="w-full bg-primary hover:bg-[#10d650] active:scale-[0.98] transition-all text-black font-bold py-4 rounded-full shadow-lg shadow-primary/30 flex items-center justify-center gap-2"
                    style={{ width: '100%', backgroundColor: 'var(--color-primary)', border: 'none', color: '#000', fontWeight: 700, padding: '1rem', borderRadius: 'var(--radius-full)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', fontSize: '1rem', boxShadow: '0 8px 30px rgba(19, 236, 91, 0.3)' }}
                >
                    Cek Status Pembayaran
                </button>
            </div>
        </div>
    )
}
