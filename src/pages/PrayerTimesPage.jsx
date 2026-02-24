import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { usePrayerTimes } from '../hooks/usePrayerTimes'

export default function PrayerTimesPage() {
    const navigate = useNavigate()
    const {
        city, cities, selectCity, detectLocation, geoStatus,
        todayTimes, monthSchedule, loading, error, countdown,
    } = usePrayerTimes()

    const [showCityPicker, setShowCityPicker] = useState(false)
    const [citySearch, setCitySearch] = useState('')

    const now = new Date()
    const todayStr = `${now.getFullYear()}-${(now.getMonth() + 1).toString().padStart(2, '0')}-${now.getDate().toString().padStart(2, '0')}`

    const filteredCities = cities.filter(c =>
        c.name.toLowerCase().includes(citySearch.toLowerCase())
    )

    const dayNames = {
        Sunday: 'Min', Monday: 'Sen', Tuesday: 'Sel', Wednesday: 'Rab',
        Thursday: 'Kam', Friday: 'Jum', Saturday: 'Sab',
    }

    const monthNames = [
        'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
        'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
    ]

    return (
        <div className="bg-white dark:bg-background-dark shadow-xl min-h-screen flex flex-col relative overflow-hidden">
            {/* Sticky Header with Back and Share */}
            <div className="sticky top-0 z-20 bg-white/90 dark:bg-background-dark/90 backdrop-blur-md border-b border-slate-100 dark:border-slate-800" style={{ position: 'sticky', top: 0, zIndex: 20, backgroundColor: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(8px)', borderBottom: '1px solid var(--border-color)' }}>
                <div className="flex items-center justify-between px-4 py-3" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.75rem 1rem' }}>
                    <button className="text-slate-900 dark:text-slate-100 p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors" style={{ border: 'none', background: 'none', cursor: 'pointer', display: 'flex' }} onClick={() => navigate(-1)}>
                        <span className="material-symbols-outlined">arrow_back</span>
                    </button>
                    <h1 className="text-lg font-bold text-slate-900 dark:text-white" style={{ fontSize: '1.125rem', fontWeight: 700, margin: 0 }}>Jadwal Imsakiyah</h1>
                    <button className="text-slate-900 dark:text-slate-100 p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors" style={{ border: 'none', background: 'none', cursor: 'pointer', display: 'flex' }}>
                        <span className="material-symbols-outlined">share</span>
                    </button>
                </div>
                <div className="px-5 pb-4 space-y-4" style={{ paddingLeft: '1.25rem', paddingRight: '1.25rem', paddingBottom: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div className="relative" style={{ position: 'relative' }}>
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none" style={{ position: 'absolute', top: 0, bottom: 0, left: 0, paddingLeft: '1rem', display: 'flex', alignItems: 'center', pointerEvents: 'none' }}>
                            <span className="material-symbols-outlined text-primary" style={{ color: 'var(--color-primary)' }}>location_on</span>
                        </div>
                        <select
                            className="appearance-none w-full bg-slate-50 dark:bg-surface-dark border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 rounded-full py-3 pl-12 pr-10 focus:outline-none focus:ring-2 focus:ring-primary/50 font-medium"
                            style={{ width: '100%', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-full)', padding: '0.75rem 2.5rem 0.75rem 3rem', fontSize: '0.875rem', fontWeight: 500, outline: 'none', appearance: 'none' }}
                            value={city.id}
                            onChange={(e) => {
                                const selected = cities.find(c => c.id === e.target.value)
                                if (selected) selectCity(selected)
                            }}
                        >
                            {cities.map(c => (
                                <option key={c.id} value={c.id}>{c.name}</option>
                            ))}
                        </select>
                        <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none" style={{ position: 'absolute', top: 0, bottom: 0, right: 0, paddingRight: '1rem', display: 'flex', alignItems: 'center', pointerEvents: 'none' }}>
                            <span className="material-symbols-outlined text-slate-400">expand_more</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex-1 flex flex-col relative" style={{ flex: 1, display: 'flex', flexDirection: 'column', position: 'relative' }}>
                <div className="px-6 py-6 bg-gradient-to-b from-primary/5 to-transparent dark:from-primary/10" style={{ padding: '1.5rem', background: 'linear-gradient(to bottom, var(--color-primary-glow), transparent)' }}>
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-1" style={{ fontSize: '1.5rem', fontWeight: 700, margin: 0, marginBottom: '0.25rem' }}>Jadwal Imsakiyah 1447 H</h2>
                    <p className="text-sm text-slate-500 dark:text-slate-400 flex items-center gap-1" style={{ fontSize: '0.875rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        <span className="material-symbols-outlined text-base" style={{ fontSize: '1rem' }}>info</span>
                        Wilayah {city.name} &amp; Sekitarnya
                    </p>
                </div>

                <div className="flex-1 px-4 pb-24 overflow-x-auto no-scrollbar" style={{ flex: 1, paddingLeft: '1rem', paddingRight: '1rem', paddingBottom: '6rem', overflowX: 'auto' }}>
                    <div className="min-w-[700px] border border-slate-100 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm bg-white dark:bg-surface-dark" style={{ minWidth: '700px', border: '1px solid var(--border-color)', borderRadius: '1rem', overflow: 'hidden', backgroundColor: 'var(--bg-card)', boxShadow: 'var(--shadow-sm)' }}>
                        <div className="grid grid-cols-8 bg-slate-50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-700 py-3 sticky top-0 z-10 text-xs font-semibold text-slate-500 dark:text-slate-400 text-center uppercase tracking-wider" style={{ display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', backgroundColor: 'var(--bg-tertiary)', padding: '0.75rem 0', fontWeight: 600, fontSize: '0.75rem', color: 'var(--text-muted)', textAlign: 'center', position: 'sticky', top: 0, zIndex: 10 }}>
                            <div>RAM</div>
                            <div className="text-left pl-2">TANGGAL</div>
                            <div>IMSAK</div>
                            <div>SUBUH</div>
                            <div className="text-primary font-bold" style={{ color: 'var(--color-primary)', fontWeight: 700 }}>MAGHRIB</div>
                            <div>DZUHUR</div>
                            <div>ASHAR</div>
                            <div>ISYA</div>
                        </div>

                        <div className="divide-y divide-slate-100 dark:divide-slate-800 text-sm" style={{ fontSize: '0.875rem' }}>
                            {loading ? (
                                <div style={{ padding: '3rem', textAlign: 'center' }}>
                                    <div className="spinner" style={{ margin: '0 auto 1rem' }} />
                                    <div>Memuat jadwal...</div>
                                </div>
                            ) : monthSchedule.map((day, i) => {
                                const isToday = day.dateISO === todayStr
                                const dayNum = new Date(day.dateISO).getDate()

                                return (
                                    <div key={i}>
                                        <div
                                            className={isToday ? "grid grid-cols-8 py-4 items-center bg-primary/10 dark:bg-primary/5 border-l-4 border-primary shadow-sm relative" : "grid grid-cols-8 py-3 items-center hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors"}
                                            style={{
                                                display: 'grid',
                                                gridTemplateColumns: 'repeat(8, 1fr)',
                                                padding: '0.75rem 0',
                                                alignItems: 'center',
                                                backgroundColor: isToday ? 'var(--color-primary-glow)' : 'transparent',
                                                borderLeft: isToday ? '4px solid var(--color-primary)' : 'none'
                                            }}
                                        >
                                            <div className="text-center font-bold" style={{ fontWeight: 700 }}>{i + 1}</div>
                                            <div className="text-left pl-2 font-medium" style={{ fontWeight: 500 }}>
                                                {dayNum} {monthNames[now.getMonth()].substring(0, 3)}
                                                {isToday && <span style={{ display: 'block', fontSize: '10px', color: 'var(--color-primary)' }}>Hari Ini</span>}
                                            </div>
                                            <div className="text-center">{day.imsak}</div>
                                            <div className="text-center">{day.subuh}</div>
                                            <div className="text-center font-bold" style={{ color: 'var(--color-primary)', fontWeight: 800 }}>{day.maghrib}</div>
                                            <div className="text-center text-slate-400" style={{ color: 'var(--text-muted)' }}>{day.dzuhur}</div>
                                            <div className="text-center text-slate-400" style={{ color: 'var(--text-muted)' }}>{day.ashar}</div>
                                            <div className="text-center text-slate-400" style={{ color: 'var(--text-muted)' }}>{day.isya}</div>
                                        </div>

                                        {/* Inline CTA at specific intervals */}
                                        {i === 5 && (
                                            <div className="py-4 px-4 bg-gradient-to-r from-background-light to-white dark:from-background-dark dark:to-surface-dark border-t border-b border-slate-100 dark:border-slate-800" style={{ padding: '1rem', background: 'linear-gradient(to right, var(--bg-tertiary), #fff)', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
                                                <div className="flex items-center gap-3 p-3 rounded-xl bg-primary/10 border border-primary/20" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.75rem', backgroundColor: 'var(--color-primary-glow)', borderRadius: '0.75rem', border: '1px solid var(--color-primary-glow)' }}>
                                                    <div className="bg-primary text-white rounded-full p-2 shrink-0" style={{ backgroundColor: 'var(--color-primary)', color: '#000', borderRadius: 'var(--radius-full)', padding: '0.5rem', display: 'flex' }}>
                                                        <span className="material-symbols-outlined text-xl">volunteer_activism</span>
                                                    </div>
                                                    <div className="flex-1" style={{ flex: 1 }}>
                                                        <h4 className="text-sm font-bold text-slate-900 dark:text-white" style={{ fontSize: '0.875rem', fontWeight: 700, margin: 0 }}>Sedekah Subuh</h4>
                                                        <p className="text-xs text-slate-600 dark:text-slate-300" style={{ fontSize: '0.75rem', color: 'var(--text-muted)', margin: 0 }}>Mulai harimu dengan keberkahan.</p>
                                                    </div>
                                                    <Link to="/campaign/1" className="bg-primary hover:bg-green-500 text-black text-xs font-bold py-2 px-3 rounded-lg shadow-sm" style={{ backgroundColor: 'var(--color-primary)', color: '#000', fontSize: '0.75rem', fontWeight: 700, padding: '0.5rem 0.75rem', borderRadius: '0.5rem', textDecoration: 'none' }}>Donasi</Link>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                )
                            })}
                        </div>
                    </div>

                    <div className="mt-6 text-center" style={{ marginTop: '1.5rem', textAlign: 'center' }}>
                        <p className="text-xs text-slate-400 dark:text-slate-500" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Sumber: Kementerian Agama Republik Indonesia (Kemenag RI) untuk Wilayah {city.name}.</p>
                    </div>
                </div>

                {/* Download FAB */}
                <div className="absolute bottom-6 right-6 z-20" style={{ position: 'fixed', bottom: '6rem', right: '1.5rem', zIndex: 20 }}>
                    <button className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 p-4 rounded-full shadow-lg hover:scale-105 transition-transform flex items-center justify-center" style={{ backgroundColor: 'var(--color-primary)', color: '#000', border: 'none', padding: '1rem', borderRadius: 'var(--radius-full)', boxShadow: 'var(--shadow-lg)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <span className="material-symbols-outlined">download</span>
                    </button>
                </div>
            </div>
            <BottomNav />
        </div>
    )
}
