import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function RegisterPengelola() {
    const navigate = useNavigate()

    return (
        <div className="bg-background-light dark:bg-background-dark text-gray-900 dark:text-white font-display min-h-screen flex flex-col items-center">
            <div className="w-full max-w-md bg-white dark:bg-surface-dark min-h-screen flex flex-col relative shadow-2xl overflow-hidden pb-10">
                <div className="h-56 bg-background-light dark:bg-background-dark relative flex items-center justify-center overflow-hidden shrink-0">
                    <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-transparent"></div>
                    <div className="relative z-10 text-center p-6 mt-4">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-3xl bg-primary/10 text-primary mb-3 shadow-sm">
                            <span className="material-icons-round text-4xl">volunteer_activism</span>
                        </div>
                        <h2 className="text-xl font-bold dark:text-white">Pendaftaran Pengelola</h2>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Lengkapi data untuk verifikasi akun Anda.</p>
                    </div>
                </div>

                <div className="flex-1 px-8 -mt-6 relative z-20 bg-white dark:bg-surface-dark rounded-t-3xl shadow-[0_-10px_40px_rgba(0,0,0,0.05)]">
                    <div className="pt-8 space-y-6">
                        <div className="mb-4">
                            <h1 className="text-lg font-bold">Data Diri & Institusi</h1>
                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Mohon isi data dengan benar dan jujur.</p>
                        </div>

                        <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); navigate('/admin/dashboard') }}>
                            <div className="space-y-1.5">
                                <label className="block text-xs font-semibold ml-1">Nama Lengkap (Sesuai KTP)</label>
                                <div className="relative group">
                                    <span className="material-icons-round absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary transition-colors text-xl">person_outline</span>
                                    <input className="block w-full pl-11 pr-4 py-3.5 bg-gray-50 dark:bg-background-dark border border-gray-100 dark:border-white/5 rounded-2xl text-sm focus:ring-2 focus:ring-primary/50 outline-none" placeholder="H. Ahmad Fulan" required />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-1.5">
                                    <label className="block text-xs font-semibold ml-1">Jabatan</label>
                                    <div className="relative group">
                                        <span className="material-icons-round absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary text-xl">badge</span>
                                        <input className="block w-full pl-11 pr-4 py-3.5 bg-gray-50 dark:bg-background-dark border border-gray-100 dark:border-white/5 rounded-2xl text-sm outline-none" placeholder="Ketua DKM" required />
                                    </div>
                                </div>
                                <div className="space-y-1.5">
                                    <label className="block text-xs font-semibold ml-1">No. WhatsApp</label>
                                    <div className="relative group">
                                        <span className="material-icons-round absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary text-xl">phone_iphone</span>
                                        <input className="block w-full pl-11 pr-4 py-3.5 bg-gray-50 dark:bg-background-dark border border-gray-100 dark:border-white/5 rounded-2xl text-sm outline-none" placeholder="0812..." type="tel" required />
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-1.5">
                                <label className="block text-xs font-semibold ml-1">Nama Masjid / Panti</label>
                                <div className="relative group">
                                    <span className="material-icons-round absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-primary text-xl">mosque</span>
                                    <input className="block w-full pl-11 pr-4 py-3.5 bg-gray-50 dark:bg-background-dark border border-gray-100 dark:border-white/5 rounded-2xl text-sm outline-none" placeholder="Masjid Raya Al-Amanah" required />
                                </div>
                            </div>

                            <div className="mt-8 pt-4 border-t border-gray-100 dark:border-white/5">
                                <h3 className="text-sm font-bold mb-4 flex items-center">
                                    <span className="material-icons-round text-primary mr-2">verified_user</span>
                                    Bukti Verifikasi
                                </h3>
                                <div className="grid grid-cols-1 gap-3">
                                    {['Foto Selfie KTP', 'Foto KTP', 'SK Kepengurusan', 'Foto Lokasi'].map((item, i) => (
                                        <button key={i} type="button" className="w-full flex items-center p-3 border-2 border-dashed border-gray-200 dark:border-white/10 rounded-2xl hover:border-primary hover:bg-primary/5 transition-all text-left group">
                                            <div className="w-10 h-10 rounded-xl bg-gray-50 dark:bg-background-dark flex items-center justify-center mr-3 group-hover:text-primary">
                                                <span className="material-icons-round">add_a_photo</span>
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="text-xs font-bold">{item}</span>
                                                <span className="text-[10px] text-gray-400">Ketuk untuk unggah file</span>
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <button className="w-full bg-primary text-black font-bold py-4 rounded-2xl shadow-lg shadow-primary/30 hover:shadow-primary/40 transition-all flex items-center justify-center mt-6">
                                DAFTAR SEKARANG
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}
