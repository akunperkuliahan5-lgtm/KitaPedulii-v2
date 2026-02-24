import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function RegisterDonatur() {
    const navigate = useNavigate()

    return (
        <div className="bg-background-light dark:bg-background-dark text-gray-900 dark:text-white font-display min-h-screen flex flex-col">
            <div className="flex items-center p-4 pb-2 sticky top-0 bg-background-light dark:bg-background-dark z-10">
                <button
                    onClick={() => navigate(-1)}
                    className="text-gray-900 dark:text-white flex size-12 shrink-0 items-center justify-start hover:bg-primary/10 rounded-full transition-colors"
                >
                    <span className="material-symbols-outlined">arrow_back</span>
                </button>
                <h2 className="text-lg font-bold leading-tight tracking-tight flex-1 text-center pr-12">Daftar Akun Baru</h2>
            </div>

            <div className="flex flex-col gap-3 px-6 py-6">
                <button className="flex min-w-[84px] cursor-pointer items-center justify-center gap-3 overflow-hidden rounded-full h-14 px-5 bg-white dark:bg-surface-dark border border-gray-100 dark:border-white/5 text-gray-700 dark:text-gray-300 text-base font-semibold transition-all hover:bg-gray-50">
                    <img alt="Google" className="w-5 h-5" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD3-8I-2OfbFH_zS2dx7yHrNXPegtd1WzEW2aubgXxvvsVvo89Q5vgmClbzXvjk7zqTXKPkv6fdKZJvgXMpmEcd9sDeOhzZGIxtsq3QJA0UqvEjzg2QllUf1Kdquc-6fx9j8ltuLKwu9YS2gTA6S3LhCBV6JFGk21gF8NHAWNVhM72PDYUhKEYNi-jaAafIViRGsZnxXq-b5LlgPPgY7mqzZgLZ7NHJEmV6gDdtWG2M2vbiKWlu-rQhmyfZa34DJ_VPnCx9LlcFMiTK" />
                    <span>Daftar dengan Google</span>
                </button>
                <button className="flex min-w-[84px] cursor-pointer items-center justify-center gap-3 overflow-hidden rounded-full h-14 px-5 bg-[#25D366]/10 border border-[#25D366]/20 text-gray-800 dark:text-gray-200 text-base font-semibold hover:bg-[#25D366]/20">
                    <span className="material-symbols-outlined text-[#25D366]">chat</span>
                    <span>Daftar dengan WhatsApp</span>
                </button>
            </div>

            <div className="flex items-center px-6 py-4">
                <div className="flex-grow h-px bg-gray-100 dark:bg-white/5"></div>
                <span className="px-4 text-[10px] font-bold tracking-widest text-gray-400 uppercase">ATAU EMAIL</span>
                <div className="flex-grow h-px bg-gray-100 dark:bg-white/5"></div>
            </div>

            <form className="flex flex-col gap-4 px-6 py-2" onSubmit={(e) => { e.preventDefault(); navigate('/') }}>
                <div className="flex flex-col gap-1">
                    <p className="text-sm font-semibold px-1">Nama Lengkap</p>
                    <div className="relative group">
                        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary">person</span>
                        <input className="w-full rounded-2xl border border-gray-100 dark:border-white/5 bg-white dark:bg-surface-dark h-14 pl-12 pr-4 text-base focus:ring-2 focus:ring-primary/20 outline-none" placeholder="Ahmad Abdullah" type="text" required />
                    </div>
                </div>
                <div className="flex flex-col gap-1">
                    <p className="text-sm font-semibold px-1">Email</p>
                    <div className="relative group">
                        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary">mail</span>
                        <input className="w-full rounded-2xl border border-gray-100 dark:border-white/5 bg-white dark:bg-surface-dark h-14 pl-12 pr-4 text-base focus:ring-2 focus:ring-primary/20 outline-none" placeholder="ahmad@email.com" type="email" required />
                    </div>
                </div>
                <div className="flex flex-col gap-1">
                    <p className="text-sm font-semibold px-1">Nomor WhatsApp</p>
                    <div className="relative group">
                        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary">call</span>
                        <input className="w-full rounded-2xl border border-gray-100 dark:border-white/5 bg-white dark:bg-surface-dark h-14 pl-12 pr-4 text-base focus:ring-2 focus:ring-primary/20 outline-none" placeholder="0812XXXXXXXX" type="tel" required />
                    </div>
                </div>
                <div className="flex flex-col gap-1">
                    <p className="text-sm font-semibold px-1">Password</p>
                    <div className="relative group">
                        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary">lock</span>
                        <input className="w-full rounded-2xl border border-gray-100 dark:border-white/5 bg-white dark:bg-surface-dark h-14 pl-12 pr-12 text-base focus:ring-2 focus:ring-primary/20 outline-none" placeholder="Min. 8 karakter" type="password" required />
                    </div>
                </div>

                <button className="flex items-center justify-center rounded-full h-16 bg-primary text-black text-lg font-bold shadow-lg shadow-primary/20 hover:brightness-105 transition-all mt-4">
                    DAFTAR SEKARANG
                </button>
            </form>

            <div className="flex flex-col items-center justify-center py-6">
                <p className="text-gray-500 dark:text-gray-400 text-sm">
                    Sudah punya akun?
                    <button onClick={() => navigate('/login')} className="text-primary font-bold ml-1 hover:underline">Masuk disini</button>
                </p>
            </div>
        </div>
    )
}
