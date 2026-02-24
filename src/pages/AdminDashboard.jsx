import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const SidebarItem = ({ icon, label, active, onClick }) => (
    <button
        onClick={onClick}
        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${active
            ? 'bg-primary text-black shadow-lg shadow-primary/20'
            : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
    >
        <span className="material-symbols-outlined text-xl">{icon}</span>
        <span className="font-medium text-sm">{label}</span>
    </button>
)

export default function AdminDashboard() {
    const navigate = useNavigate()
    const [activeTab, setActiveTab] = useState('dashboard')

    const menuItems = [
        { id: 'dashboard', icon: 'dashboard', label: 'Dashboard' },
        { id: 'verifikasi', icon: 'verified_user', label: 'Verifikasi Masjid' },
        { id: 'campaign', icon: 'campaign', label: 'Campaign' },
        { id: 'transaksi', icon: 'receipt_long', label: 'Transaksi' },
        { id: 'users', icon: 'group', label: 'User' },
        { id: 'audit', icon: 'history', label: 'Audit Log' },
    ]

    return (
        <div className="flex min-h-screen bg-background-light dark:bg-background-dark font-display text-slate-900 overflow-hidden">
            {/* Sidebar */}
            <aside className="w-72 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col fixed h-full z-50 transition-all">
                <div className="p-6 flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
                    <div className="size-10 bg-primary rounded-xl flex items-center justify-center text-black shadow-lg shadow-primary/20">
                        <span className="material-symbols-outlined text-2xl font-bold">mosque</span>
                    </div>
                    <div>
                        <h1 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">MosquePay</h1>
                        <p className="text-xs text-slate-500 font-medium">Admin Central</p>
                    </div>
                </div>

                <nav className="flex-1 px-4 mt-4 space-y-2">
                    {menuItems.map((item) => (
                        <SidebarItem
                            key={item.id}
                            {...item}
                            active={activeTab === item.id}
                            onClick={() => setActiveTab(item.id)}
                        />
                    ))}
                </nav>

                <div className="p-6 border-t border-slate-100 dark:border-slate-800">
                    <div className="bg-primary/5 rounded-2xl p-4 mb-4">
                        <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-2">System Status</p>
                        <div className="flex items-center gap-2">
                            <div className="size-2 rounded-full bg-primary animate-pulse"></div>
                            <span className="text-xs text-slate-600 dark:text-slate-400 font-medium">All systems operational</span>
                        </div>
                    </div>
                    <button
                        onClick={() => navigate('/')}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-all font-semibold text-sm"
                    >
                        <span className="material-symbols-outlined text-xl">logout</span>
                        Keluar
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 ml-72 min-h-screen overflow-y-auto no-scrollbar">
                {/* Header */}
                <header className="h-20 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-8 flex items-center justify-between sticky top-0 z-40">
                    <div className="flex items-center gap-4 flex-1 max-w-xl">
                        <div className="relative w-full group">
                            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors">search</span>
                            <input
                                className="w-full bg-slate-100 dark:bg-slate-800 border-none rounded-full py-2.5 pl-10 pr-4 text-sm focus:ring-2 focus:ring-primary/50 transition-all outline-none text-slate-900 dark:text-white"
                                placeholder="Search campaign, masjid, or transaction ID..."
                                type="text"
                            />
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <button className="relative p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-all">
                            <span className="material-symbols-outlined">notifications</span>
                            <span className="absolute top-2.5 right-2.5 size-2 bg-red-500 rounded-full border-2 border-white dark:border-slate-900"></span>
                        </button>
                        <div className="h-8 w-px bg-slate-200 dark:bg-slate-800 mx-2"></div>
                        <div className="flex items-center gap-3 cursor-pointer group">
                            <div className="text-right hidden sm:block">
                                <p className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors">Ahmad Ridwan</p>
                                <p className="text-xs text-slate-500 font-medium">Super Admin</p>
                            </div>
                            <div className="size-10 rounded-full bg-slate-200 border-2 border-white shadow-sm overflow-hidden bg-center bg-no-repeat bg-cover" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200')" }}></div>
                        </div>
                    </div>
                </header>

                <div className="p-8 max-w-7xl mx-auto">
                    <div className="mb-8">
                        <h2 className="text-2xl font-bold text-slate-900 dark:text-white capitalize">{activeTab} Overview</h2>
                        <p className="text-slate-500 dark:text-slate-400 font-medium">Welcome back, Ahmad. Here's what's happening today.</p>
                    </div>

                    {/* Summary Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                        {[
                            { label: 'Masjid Terdaftar', value: '1,284', trend: '+12%', icon: 'mosque', color: 'primary' },
                            { label: 'Campaign Aktif', value: '456', trend: '+5.2%', icon: 'campaign', color: 'blue-500' },
                            { label: 'Total Dana', value: 'Rp 2.41B', trend: '+18%', icon: 'payments', color: 'amber-500' },
                            { label: 'Transaksi', value: '892', trend: '-2.4%', icon: 'account_balance_wallet', color: 'emerald-500' },
                        ].map((card, i) => (
                            <div key={i} className="bg-white dark:bg-slate-900 p-6 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm hover:shadow-md transition-all group">
                                <div className="flex justify-between items-start mb-4">
                                    <div className={`size-12 rounded-xl flex items-center justify-center transition-all ${card.color === 'primary' ? 'bg-primary/10 text-primary group-hover:bg-primary group-hover:text-black' :
                                            card.color === 'blue-500' ? 'bg-blue-500/10 text-blue-500 group-hover:bg-blue-500 group-hover:text-white' :
                                                card.color === 'amber-500' ? 'bg-amber-500/10 text-amber-500 group-hover:bg-amber-500 group-hover:text-white' :
                                                    'bg-emerald-500/10 text-emerald-500 group-hover:bg-emerald-500 group-hover:text-white'
                                        }`}>
                                        <span className="material-symbols-outlined">{card.icon}</span>
                                    </div>
                                    <span className={`flex items-center text-xs font-bold px-2 py-1 rounded-full ${card.trend.startsWith('+') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                        {card.trend}
                                    </span>
                                </div>
                                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{card.label}</p>
                                <h3 className="text-2xl font-bold dark:text-white mt-1">{card.value}</h3>
                            </div>
                        ))}
                    </div>

                    {/* Main Content Area */}
                    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
                        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
                            <div>
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Campaign Hampir Selesai</h3>
                                <p className="text-sm text-slate-500 font-medium">Campaigns reaching over 80% of their target funding.</p>
                            </div>
                            <button className="bg-slate-100 dark:bg-slate-800 hover:bg-primary/10 hover:text-primary transition-all text-slate-600 dark:text-slate-400 px-4 py-2 rounded-full text-xs font-bold">View All</button>
                        </div>
                        <div className="p-6 space-y-6">
                            {[
                                {
                                    title: 'Pembangunan Masjid Al-Ikhlas Tahap II',
                                    org: 'Masjid Al-Ikhlas',
                                    loc: 'Bandung, Jawa Barat',
                                    progress: 92,
                                    target: '750.000.000',
                                    remaining: '60.000.000',
                                    img: 'https://images.unsplash.com/photo-1542810634-71277d95dcbb?auto=format&fit=crop&q=80&w=300'
                                },
                                {
                                    title: 'Renovasi Atap Panti Asuhan Nurul Iman',
                                    org: 'Yayasan Nurul Iman',
                                    loc: 'Sleman, Yogyakarta',
                                    progress: 85,
                                    target: '120.000.000',
                                    remaining: '18.000.000',
                                    img: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=300'
                                },
                                {
                                    title: 'Pengadaan Al-Quran Madrasah',
                                    org: 'Madrasah Al-Hikmah',
                                    loc: 'Tangerang, Banten',
                                    progress: 81,
                                    target: '45.000.000',
                                    remaining: '8.550.000',
                                    img: 'https://images.unsplash.com/photo-1564769625905-50e93615e769?auto=format&fit=crop&q=80&w=300'
                                }
                            ].map((item, i) => (
                                <div key={i} className="flex flex-col md:flex-row items-center gap-6 p-4 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all border border-transparent hover:border-slate-100 dark:hover:border-slate-800">
                                    <div className="w-full md:w-48 aspect-video rounded-xl bg-center bg-no-repeat bg-cover shadow-inner shrink-0" style={{ backgroundImage: `url('${item.img}')` }}></div>
                                    <div className="flex-1 w-full">
                                        <div className="flex justify-between items-start mb-2">
                                            <div>
                                                <h4 className="font-bold text-slate-900 dark:text-white">{item.title}</h4>
                                                <p className="text-xs text-slate-500 font-medium">{item.org} • {item.loc}</p>
                                            </div>
                                            <div className="text-right">
                                                <span className="text-primary font-bold text-lg">{item.progress}%</span>
                                                <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Collected</p>
                                            </div>
                                        </div>
                                        <div className="w-full h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden mb-3">
                                            <div className="h-full bg-primary rounded-full transition-all duration-1000" style={{ width: `${item.progress}%` }}></div>
                                        </div>
                                        <div className="flex justify-between items-center">
                                            <div className="flex gap-4">
                                                <div>
                                                    <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Target</p>
                                                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Rp {item.target}</p>
                                                </div>
                                                <div>
                                                    <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Remaining</p>
                                                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Rp {item.remaining}</p>
                                                </div>
                                            </div>
                                            <button className="bg-primary hover:bg-primary-dark text-black text-xs font-bold px-4 py-2 rounded-full shadow-md shadow-primary/20 hover:scale-105 transition-all">Review</button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <footer className="mt-8 flex justify-between items-center text-slate-400 dark:text-slate-500">
                        <p className="text-xs font-medium">© 2026 KitaPeduli Admin Platform. All rights reserved.</p>
                        <div className="flex gap-4">
                            <button className="text-xs hover:text-primary transition-colors font-bold uppercase tracking-widest">Privacy Policy</button>
                            <button className="text-xs hover:text-primary transition-colors font-bold uppercase tracking-widest">Terms</button>
                        </div>
                    </footer>
                </div>
            </main>
        </div>
    )
}
