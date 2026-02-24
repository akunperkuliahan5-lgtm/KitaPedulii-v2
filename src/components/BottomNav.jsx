import { Link, useLocation } from 'react-router-dom'

export default function BottomNav() {
    const location = useLocation()
    const path = location.pathname

    return (
        <nav className="fixed bottom-0 w-full max-w-md bg-white dark:bg-background-dark border-t border-gray-100 dark:border-gray-800/50 pb-safe z-30 shadow-[0_-8px_30px_rgba(0,0,0,0.04)]" style={{ position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: '480px', backgroundColor: 'var(--bg-card)', borderTop: '1px solid var(--border-color)', paddingBottom: 'env(safe-area-inset-bottom)', zIndex: 100, boxShadow: '0 -8px 30px rgba(0,0,0,0.04)' }}>
            <div className="grid grid-cols-4 h-20 items-center px-4" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', height: '5rem', alignItems: 'center', paddingLeft: '1rem', paddingRight: '1rem' }}>
                <Link
                    to="/"
                    className="flex flex-col items-center justify-center space-y-1 w-full h-full group"
                    style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '0.25rem', height: '100%' }}
                >
                    <div
                        className="w-12 h-8 rounded-full flex items-center justify-center transition-all duration-300"
                        style={{
                            width: '3rem',
                            height: '2rem',
                            borderRadius: 'var(--radius-full)',
                            backgroundColor: path === '/' ? 'var(--color-primary-glow)' : 'transparent',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}
                    >
                        <span className="material-icons-round text-[24px]" style={{ fontSize: '24px', color: path === '/' ? 'var(--color-primary-dark)' : 'var(--text-muted)' }}>
                            {path === '/' ? 'home_filled' : 'home'}
                        </span>
                    </div>
                    <span className="text-[11px] font-bold" style={{ fontSize: '11px', fontWeight: path === '/' ? 700 : 500, color: path === '/' ? 'var(--color-primary-dark)' : 'var(--text-muted)' }}>Beranda</span>
                </Link>

                <Link
                    to="/jadwal"
                    className="flex flex-col items-center justify-center space-y-1 w-full h-full group"
                    style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '0.25rem', height: '100%' }}
                >
                    <div
                        className="w-12 h-8 rounded-full flex items-center justify-center transition-all duration-300"
                        style={{
                            width: '3rem',
                            height: '2rem',
                            borderRadius: 'var(--radius-full)',
                            backgroundColor: path === '/jadwal' ? 'var(--color-primary-glow)' : 'transparent',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}
                    >
                        <span className="material-icons-round text-[24px]" style={{ fontSize: '24px', color: path === '/jadwal' ? 'var(--color-primary-dark)' : 'var(--text-muted)' }}>
                            {path === '/jadwal' ? 'schedule' : 'schedule'}
                        </span>
                    </div>
                    <span className="text-[11px] font-bold" style={{ fontSize: '11px', fontWeight: path === '/jadwal' ? 700 : 500, color: path === '/jadwal' ? 'var(--color-primary-dark)' : 'var(--text-muted)' }}>Jadwal</span>
                </Link>

                <Link
                    to="/"
                    className="flex flex-col items-center justify-center space-y-1 w-full h-full group"
                    style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '0.25rem', height: '100%' }}
                    onClick={e => {
                        e.preventDefault()
                        alert('Fitur Simpan segera hadir!')
                    }}
                >
                    <div
                        className="w-12 h-8 rounded-full flex items-center justify-center transition-all duration-300"
                        style={{
                            width: '3rem',
                            height: '2rem',
                            borderRadius: 'var(--radius-full)',
                            backgroundColor: 'transparent',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}
                    >
                        <span className="material-icons-round text-[24px]" style={{ fontSize: '24px', color: 'var(--text-muted)' }}>
                            bookmark_border
                        </span>
                    </div>
                    <span className="text-[11px] font-medium" style={{ fontSize: '11px', fontWeight: 500, color: 'var(--text-muted)' }}>Simpan</span>
                </Link>

                <Link
                    to="/profile"
                    className="flex flex-col items-center justify-center space-y-1 w-full h-full group"
                    style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '0.25rem', height: '100%' }}
                >
                    <div
                        className="w-12 h-8 rounded-full flex items-center justify-center transition-all duration-300"
                        style={{
                            width: '3rem',
                            height: '2rem',
                            borderRadius: 'var(--radius-full)',
                            backgroundColor: path === '/profile' ? 'var(--color-primary-glow)' : 'transparent',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                        }}
                    >
                        <span className="material-icons-round text-[24px]" style={{ fontSize: '24px', color: path === '/profile' ? 'var(--color-primary-dark)' : 'var(--text-muted)' }}>
                            {path === '/profile' ? 'person' : 'person_outline'}
                        </span>
                    </div>
                    <span className="text-[11px] font-bold" style={{ fontSize: '11px', fontWeight: path === '/profile' ? 700 : 500, color: path === '/profile' ? 'var(--color-primary-dark)' : 'var(--text-muted)' }}>Akun</span>
                </Link>
            </div>
        </nav>
    )
}
