import { Link } from 'react-router-dom'
import { usePrayerTimes } from '../hooks/usePrayerTimes'

export default function PrayerWidget() {
    const { city, todayTimes, loading, countdown, error } = usePrayerTimes()

    const today = new Date()
    const dateFormatted = today.toLocaleDateString('id-ID', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    })

    if (loading && !todayTimes) {
        return (
            <div className="prayer-widget-wrapper">
                <div className="prayer-widget-card">
                    <div className="prayer-widget-skeleton">
                        <div className="skeleton" style={{ width: '60%', height: 14, marginBottom: 8 }} />
                        <div className="skeleton" style={{ width: '40%', height: 10, marginBottom: 16 }} />
                        <div style={{ display: 'flex', gap: 8 }}>
                            {[1, 2, 3].map(i => (
                                <div key={i} className="skeleton" style={{ flex: 1, height: 52 }} />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    if (error && !todayTimes) {
        return null // Silently fail — don't block the home page
    }

    if (!todayTimes) return null

    const prayers = [
        { key: 'imsak', label: 'Imsak', time: todayTimes.imsak, icon: '🌙' },
        { key: 'subuh', label: 'Subuh', time: todayTimes.subuh, icon: '🌅' },
        { key: 'dzuhur', label: 'Dzuhur', time: todayTimes.dzuhur, icon: '☀️' },
        { key: 'ashar', label: 'Ashar', time: todayTimes.ashar, icon: '🌤️' },
        { key: 'maghrib', label: 'Maghrib', time: todayTimes.maghrib, icon: '🌇' },
        { key: 'isya', label: 'Isya', time: todayTimes.isya, icon: '🌃' },
    ]

    const isNextPrayer = (label) => {
        return countdown.targetName === label ||
            (label === 'Imsak' && countdown.targetName === 'Imsak')
    }

    return (
        <section className="prayer-widget-wrapper" style={{ padding: '0 1.5rem', paddingTop: '0.25rem' }}>
            {/* Countdown Banner (highlighted when Maghrib is next) */}
            {countdown.targetName && (
                <div className={`prayer-countdown-banner ${countdown.isMaghrib ? 'maghrib' : ''}`} style={{ marginBottom: '0.5rem' }}>
                    <div className="prayer-countdown-left">
                        <div className="prayer-countdown-icon">
                            <span className="material-icons-round" style={{ fontSize: '1.5rem' }}>
                                {countdown.isMaghrib ? '🌇' : 'schedule'}
                            </span>
                        </div>
                        <div>
                            <div className="prayer-countdown-label">
                                {countdown.isMaghrib ? 'Buka Puasa (Maghrib)' : `Menuju ${countdown.targetName}`}
                            </div>
                            <div className="prayer-countdown-city" style={{ display: 'flex', alignItems: 'center' }}>
                                <span className="material-icons-round" style={{ fontSize: '0.875rem', marginRight: '0.25rem' }}>location_on</span>
                                {city.name} · {countdown.targetTime}
                            </div>
                        </div>
                    </div>
                    <div className="prayer-countdown-time" style={{ fontWeight: 800 }}>
                        {countdown.text}
                    </div>
                </div>
            )}

            {/* Prayer Times Card from UI Design */}
            <div className="bg-white dark:bg-card-dark rounded-xl p-3 shadow-sm border border-gray-100 dark:border-gray-800/50" style={{ marginBottom: '1rem' }}>
                <div className="flex justify-between items-center mb-2" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                    <div>
                        <h2 className="text-sm font-bold text-gray-900 dark:text-white flex items-center" style={{ margin: 0, fontSize: '0.875rem', fontWeight: 700, display: 'flex', alignItems: 'center' }}>
                            <span className="material-icons-round text-primary mr-1.5 text-lg" style={{ color: 'var(--color-primary)', marginRight: '0.375rem', fontSize: '1.125rem' }}>schedule</span>
                            Jadwal Imsakiyah
                        </h2>
                        <p className="text-[10px] text-text-muted-light dark:text-text-muted-dark" style={{ fontSize: '10px', color: 'var(--text-muted)', marginTop: '0.125rem' }}>
                            {dateFormatted} • {city.name}
                        </p>
                    </div>
                    <Link to="/jadwal" className="text-[11px] font-semibold text-primary-dark dark:text-primary hover:underline" style={{ fontSize: '11px', fontWeight: 600, color: 'var(--color-primary-dark)', textDecoration: 'none' }}>
                        Lihat Lengkap
                    </Link>
                </div>

                <div className="grid grid-cols-3 gap-2" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.5rem' }}>
                    {prayers.map(p => (
                        <div
                            key={p.key}
                            className={isNextPrayer(p.label) ? "bg-primary dark:bg-primary rounded-xl p-2 text-center shadow-lg shadow-primary/20" : "bg-primary/5 dark:bg-primary/10 rounded-xl p-2 text-center border border-primary/10"}
                            style={{
                                backgroundColor: isNextPrayer(p.label) ? 'var(--color-primary)' : 'var(--bg-tertiary)',
                                borderRadius: 'var(--radius-md)',
                                padding: '0.5rem',
                                textAlign: 'center',
                                border: isNextPrayer(p.label) ? 'none' : '1px solid var(--color-primary-glow)',
                                boxShadow: isNextPrayer(p.label) ? '0 4px 12px var(--color-primary-glow)' : 'none'
                            }}
                        >
                            <p className="text-[9px] font-medium text-text-muted-light dark:text-text-muted-dark mb-0.5" style={{ fontSize: '9px', fontWeight: 500, color: isNextPrayer(p.label) ? 'rgba(0,0,0,0.6)' : 'var(--text-muted)', marginBottom: '0.125rem', textTransform: 'uppercase' }}>{p.label}</p>
                            <p className="text-xs font-bold text-primary-dark dark:text-primary" style={{ fontSize: '0.75rem', fontWeight: 700, color: isNextPrayer(p.label) ? '#000' : 'var(--color-primary-dark)', margin: 0 }}>{p.time}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Contextual CTA - "Sambil menunggu buka..." */}
            {countdown.isMaghrib && countdown.seconds > 0 && countdown.seconds < 7200 && (
                <Link to="/campaign/2" className="prayer-cta-banner" style={{ textDecoration: 'none', marginBottom: '1rem' }}>
                    <div className="prayer-cta-icon">
                        <span className="material-icons-round">volunteer_activism</span>
                    </div>
                    <div className="prayer-cta-text">
                        <div className="prayer-cta-title">Sambil menunggu buka puasa...</div>
                        <div className="prayer-cta-subtitle">
                            Yuk sedekah buka puasa untuk Panti Asuhan 💚
                        </div>
                    </div>
                    <div className="prayer-cta-arrow">
                        <span className="material-icons-round">arrow_forward</span>
                    </div>
                </Link>
            )}
        </section>
    )
}
