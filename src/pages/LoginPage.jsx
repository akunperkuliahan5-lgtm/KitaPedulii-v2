import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function LoginPage() {
    const navigate = useNavigate()
    const [showPassword, setShowPassword] = useState(false)

    return (
        <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display min-h-screen flex justify-center items-center">
            <div className="w-full max-w-md bg-white dark:bg-background-dark min-h-screen flex flex-col relative shadow-2xl overflow-hidden">
                {/* Header Section */}
                <div className="pb-6 px-8 flex flex-col items-center justify-center bg-gradient-to-b from-primary/5 to-white dark:from-background-dark dark:to-background-dark pt-20">
                    <div className="w-16 h-16 bg-primary/20 rounded-2xl flex items-center justify-center mb-6 shadow-sm border border-primary/10">
                        <span className="material-symbols-outlined text-primary text-4xl">volunteer_activism</span>
                    </div>
                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white text-center mb-2">Selamat Datang, #OrangBaik</h1>
                    <p className="text-slate-500 dark:text-slate-400 text-center text-sm px-4">
                        Mulai langkah kebaikanmu hari ini untuk membantu ribuan masjid dan yatim piatu.
                    </p>
                </div>

                <main className="flex-1 px-6 pb-8 flex flex-col justify-start space-y-6">
                    {/* Social Login */}
                    <div className="space-y-3">
                        <button className="w-full bg-white dark:bg-card-dark border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-700 dark:text-white font-medium py-3.5 rounded-xl shadow-sm transition-all flex items-center justify-center relative group">
                            <div className="absolute left-4 w-6 h-6 flex items-center justify-center">
                                <svg className="w-5 h-5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"></path>
                                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"></path>
                                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"></path>
                                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"></path>
                                </svg>
                            </div>
                            <span>Lanjutkan dengan Google</span>
                        </button>
                        <button className="w-full bg-white dark:bg-card-dark border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-700 dark:text-white font-medium py-3.5 rounded-xl shadow-sm transition-all flex items-center justify-center relative group">
                            <div className="absolute left-4 w-6 h-6 flex items-center justify-center">
                                <svg className="w-6 h-6 text-green-500" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"></path>
                                </svg>
                            </div>
                            <span>Lanjutkan dengan WhatsApp</span>
                        </button>
                    </div>

                    <div className="relative flex py-2 items-center">
                        <div className="flex-grow border-t border-gray-200 dark:border-gray-700"></div>
                        <span className="flex-shrink-0 mx-4 text-xs text-slate-500 dark:text-slate-400 font-medium uppercase tracking-wider">atau masuk dengan email</span>
                        <div className="flex-grow border-t border-gray-200 dark:border-gray-700"></div>
                    </div>

                    {/* Email Form */}
                    <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); navigate('/role-selection') }}>
                        <div className="space-y-1">
                            <label className="text-sm font-medium text-slate-700 dark:text-slate-300 ml-1" htmlFor="email">Email</label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                                    <span className="material-icons-round text-gray-400 group-focus-within:text-primary transition-colors text-xl">email</span>
                                </div>
                                <input
                                    className="block w-full pl-11 pr-4 py-3.5 bg-gray-50 dark:bg-card-dark/50 border border-gray-200 dark:border-gray-700 rounded-xl text-sm focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none text-slate-900 dark:text-white placeholder-gray-400"
                                    id="email"
                                    placeholder="nama@email.com"
                                    required
                                    type="email"
                                />
                            </div>
                        </div>
                        <div className="space-y-1">
                            <label className="text-sm font-medium text-slate-700 dark:text-slate-300 ml-1" htmlFor="password">Password</label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                                    <span className="material-icons-round text-gray-400 group-focus-within:text-primary transition-colors text-xl">lock</span>
                                </div>
                                <input
                                    className="block w-full pl-11 pr-12 py-3.5 bg-gray-50 dark:bg-card-dark/50 border border-gray-200 dark:border-gray-700 rounded-xl text-sm focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none text-slate-900 dark:text-white placeholder-gray-400"
                                    id="password"
                                    placeholder="••••••••"
                                    required
                                    type={showPassword ? "text" : "password"}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute inset-y-0 right-0 pr-3.5 flex items-center hover:text-primary transition-colors text-gray-400"
                                >
                                    <span className="material-icons-round text-xl">{showPassword ? 'visibility' : 'visibility_off'}</span>
                                </button>
                            </div>
                            <div className="flex justify-end pt-1">
                                <button type="button" className="text-xs font-medium text-primary-dark dark:text-primary hover:underline">Lupa password?</button>
                            </div>
                        </div>
                        <button className="w-full bg-primary hover:bg-primary-dark text-black font-bold py-3.5 rounded-xl shadow-lg shadow-primary/25 transition-all flex items-center justify-center transform active:scale-95 duration-200 mt-4">
                            <span>MASUK SEKARANG</span>
                        </button>
                    </form>

                    <div className="text-center pt-2">
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                            Belum punya akun? <button onClick={() => navigate('/role-selection')} className="text-primary-dark dark:text-primary font-bold hover:underline">Daftar disini</button>
                        </p>
                    </div>
                </main>
                <div className="absolute bottom-0 left-0 w-full h-2 bg-gradient-to-r from-primary/40 via-primary to-primary/40"></div>
            </div>
        </div>
    )
}
