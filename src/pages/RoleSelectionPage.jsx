import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function RoleSelectionPage() {
    const navigate = useNavigate()

    const roles = [
        {
            title: 'Donatur',
            description: 'Saya ingin berbagi dan memberikan donasi untuk yang membutuhkan.',
            icon: 'volunteer_activism',
            path: '/register/donatur',
            image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=200',
            primary: true
        },
        {
            title: 'Penanggung Jawab',
            description: 'Saya mengelola program donasi dan penyaluran bantuan.',
            icon: 'mosque',
            path: '/register/pengelola',
            image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=200',
            primary: false
        }
    ]

    return (
        <div className="bg-background-light dark:bg-background-dark text-[#0d1b12] dark:text-white font-display min-h-screen flex flex-col">
            {/* Top App Bar */}
            <div className="flex items-center p-4 pb-2 justify-between">
                <button
                    onClick={() => navigate(-1)}
                    className="text-[#0d1b12] dark:text-white flex size-12 shrink-0 items-center justify-center hover:bg-primary/10 rounded-full transition-colors"
                >
                    <span className="material-symbols-outlined">arrow_back</span>
                </button>
                <h2 className="text-[#0d1b12] dark:text-white text-lg font-bold leading-tight tracking-tight flex-1 text-center pr-12">Pilih Peran Anda</h2>
            </div>

            {/* Hero Content */}
            <div className="flex flex-col items-center px-4 pt-8 pb-4">
                <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mb-6 shadow-sm border border-primary/10">
                    <span className="material-symbols-outlined text-primary text-4xl">volunteer_activism</span>
                </div>
                <h2 className="text-[#0d1b12] dark:text-white tracking-tight text-3xl font-bold leading-tight text-center pb-2">Selamat Datang!</h2>
                <p className="text-[#4c6655] dark:text-gray-400 text-base font-normal leading-relaxed text-center max-w-xs">
                    Silakan pilih peran Anda untuk melanjutkan ke aplikasi dan mulai berbagi kebaikan.
                </p>
            </div>

            {/* Role Selection Cards */}
            <div className="flex-1 px-4 space-y-4 max-w-md mx-auto w-full pt-4">
                {roles.map((role, i) => (
                    <div
                        key={i}
                        onClick={() => navigate(role.path)}
                        className="group flex items-stretch justify-between gap-4 rounded-2xl bg-white dark:bg-zinc-900/50 p-5 shadow-sm border border-transparent hover:border-primary/30 transition-all cursor-pointer transform active:scale-[0.98]"
                    >
                        <div className="flex flex-[2_2_0px] flex-col justify-between gap-6">
                            <div className="flex flex-col gap-1">
                                <p className="text-[#0d1b12] dark:text-white text-xl font-bold leading-tight">{role.title}</p>
                                <p className="text-[#4c6655] dark:text-gray-400 text-sm font-normal leading-normal">{role.description}</p>
                            </div>
                            <button className={`flex min-w-[100px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-10 px-6 flex-row-reverse gap-2 text-sm font-bold transition-all w-fit shadow-md ${role.primary
                                    ? 'bg-primary text-black shadow-primary/20 group-hover:bg-primary-dark'
                                    : 'bg-slate-100 dark:bg-zinc-800 text-[#0d1b12] dark:text-white hover:bg-slate-200 dark:hover:bg-zinc-700'
                                }`}>
                                <span className="material-symbols-outlined text-[18px]">chevron_right</span>
                                <span className="truncate">PILIH</span>
                            </button>
                        </div>
                        <div className="w-28 h-28 bg-center bg-no-repeat bg-cover rounded-2xl shrink-0 shadow-sm" style={{ backgroundImage: `url('${role.image}')` }}></div>
                    </div>
                ))}
            </div>

            {/* Footer Space and Discrete Admin Link */}
            <div className="mt-auto py-10 flex flex-col items-center gap-4">
                <button
                    onClick={() => navigate('/admin/dashboard')}
                    className="text-[11px] font-bold text-slate-400 dark:text-zinc-600 hover:text-primary transition-colors tracking-widest uppercase"
                >
                    Masuk sebagai Admin
                </button>
            </div>
        </div>
    )
}
