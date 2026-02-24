import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { getCampaignById, formatCurrency } from '../data/campaigns'

const AMOUNT_PRESETS = [10000, 20000, 40000, 100000, 200000, 500000]

export default function DonationFormPage() {
    const { id } = useParams()
    const navigate = useNavigate()
    const campaign = getCampaignById(id)

    const [form, setForm] = useState({
        amount: '',
        paymentMethod: 'qris',
        donorName: '',
        donorContact: '',
        hideName: false,
        message: '',
    })
    const [selectedPreset, setSelectedPreset] = useState(null)
    const [errors, setErrors] = useState({})

    if (!campaign) {
        navigate('/')
        return null
    }

    const handlePreset = (amount) => {
        setSelectedPreset(amount)
        setForm(prev => ({ ...prev, amount: amount.toString() }))
        setErrors(prev => ({ ...prev, amount: '' }))
    }

    const handleChange = (field, value) => {
        if (field === 'amount') {
            setSelectedPreset(null)
        }
        setForm(prev => ({ ...prev, [field]: value }))
        if (errors[field]) {
            setErrors(prev => ({ ...prev, [field]: '' }))
        }
    }

    const formatInputAmount = (val) => {
        const num = val.replace(/\D/g, '')
        if (!num) return ''
        return new Intl.NumberFormat('id-ID').format(Number(num))
    }

    const getRawAmount = () => {
        return Number(form.amount.replace(/\D/g, '')) || 0
    }

    const validate = () => {
        const newErrors = {}
        const rawAmount = getRawAmount()

        if (!rawAmount || rawAmount < 1000) {
            newErrors.amount = 'Minimum donasi Rp 1.000'
        }
        if (!form.donorName.trim()) {
            newErrors.donorName = 'Nama lengkap wajib diisi'
        }
        if (!form.donorContact.trim()) {
            newErrors.donorContact = 'No WA atau Email wajib diisi'
        }
        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = () => {
        if (!validate()) return

        // Store donation data in sessionStorage for the payment page
        const donationData = {
            campaignId: campaign.id,
            campaignTitle: campaign.title,
            campaignImage: campaign.image,
            campaignOrg: campaign.organization,
            amount: getRawAmount(),
            paymentMethod: form.paymentMethod,
            donorName: form.hideName ? 'Hamba Allah' : form.donorName,
            donorContact: form.donorContact,
            message: form.message,
            hideName: form.hideName,
            timestamp: Date.now(),
        }
        sessionStorage.setItem('pendingDonation', JSON.stringify(donationData))
        navigate(`/payment/${campaign.id}`)
    }

    return (
        <div className="bg-background-light dark:bg-background-dark font-display text-gray-800 dark:text-gray-100 antialiased min-h-screen pb-32">
            {/* Header */}
            <header className="sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-gray-200 dark:border-gray-800" style={{ position: 'sticky', top: 0, zIndex: 50, backgroundColor: 'rgba(246, 248, 246, 0.8)', backdropFilter: 'blur(12px)', borderBottom: '1px solid var(--border-color)' }}>
                <div className="px-4 h-16 flex items-center justify-between max-w-md mx-auto" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '4rem', padding: '0 1rem' }}>
                    <button
                        className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors"
                        onClick={() => navigate(-1)}
                        style={{ border: 'none', background: 'none', cursor: 'pointer', padding: '0.5rem', display: 'flex' }}
                    >
                        <span className="material-icons-round text-2xl">arrow_back</span>
                    </button>
                    <h1 className="text-lg font-semibold tracking-tight" style={{ fontSize: '1.125rem', fontWeight: 600, margin: 0 }}>Formulir Donasi Amanah</h1>
                    <div className="w-10" style={{ width: '2.5rem' }}></div>
                </div>
            </header>

            <main className="max-w-md mx-auto p-4 space-y-6" style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {/* Campaign Mini Context */}
                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', padding: '0.5rem' }}>
                    <img src={campaign.image} style={{ width: '3.5rem', height: '3.5rem', borderRadius: '0.75rem', objectFit: 'cover' }} alt="" />
                    <div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Anda berdonasi untuk:</div>
                        <div style={{ fontSize: '0.875rem', fontWeight: 700, lineHeight: 1.2 }}>{campaign.title}</div>
                    </div>
                </div>

                {/* Section: Nominal Input */}
                <section className="bg-white dark:bg-white/5 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-800" style={{ backgroundColor: 'var(--bg-card)', padding: '1.5rem', borderRadius: '1rem', border: '1px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}>
                    <h2 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-4 uppercase tracking-wider" style={{ fontSize: '0.75rem', fontWeight: 500, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '1rem', margin: 0 }}>Mau donasi berapa?</h2>

                    {/* Manual Input */}
                    <div className="relative mb-6" style={{ position: 'relative', marginBottom: '1.5rem' }}>
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-semibold text-xl" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', fontWeight: 600, fontSize: '1.25rem', color: 'var(--text-muted)' }}>Rp</span>
                        <input
                            className={`w-full pl-12 pr-4 py-4 bg-gray-50 dark:bg-black/20 border-2 rounded-xl text-3xl font-bold text-gray-900 dark:text-white transition-all outline-none text-right ${errors.amount ? 'border-red-500' : 'border-primary'}`}
                            style={{ width: '100%', padding: '1rem 1rem 1rem 3rem', backgroundColor: 'var(--bg-tertiary)', border: `2px solid ${errors.amount ? 'var(--color-error)' : 'var(--color-primary)'}`, borderRadius: '0.75rem', fontSize: '1.875rem', fontWeight: 700, outline: 'none', textAlign: 'right', color: 'var(--text-primary)' }}
                            placeholder="0"
                            type="text"
                            value={form.amount ? formatInputAmount(form.amount) : ''}
                            onChange={(e) => {
                                const raw = e.target.value.replace(/[^\d]/g, '')
                                handleChange('amount', raw)
                            }}
                        />
                    </div>

                    {/* Quick Chips */}
                    <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2" style={{ display: 'flex', gap: '0.75rem', overflowX: 'auto', paddingBottom: '0.5rem' }}>
                        {AMOUNT_PRESETS.map(amt => (
                            <button
                                key={amt}
                                className={`flex-shrink-0 px-6 py-3 rounded-full font-medium transition-all ${selectedPreset === amt ? 'bg-primary/20 border-primary text-primary-dark font-bold' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 border-transparent hover:bg-primary/10'}`}
                                style={{
                                    flexShrink: 0,
                                    padding: '0.75rem 1.5rem',
                                    borderRadius: 'var(--radius-full)',
                                    fontSize: '0.875rem',
                                    fontWeight: selectedPreset === amt ? 700 : 500,
                                    backgroundColor: selectedPreset === amt ? 'var(--color-primary-glow)' : 'var(--bg-tertiary)',
                                    color: selectedPreset === amt ? 'var(--color-primary-dark)' : 'var(--text-muted)',
                                    border: `1px solid ${selectedPreset === amt ? 'var(--color-primary)' : 'transparent'}`,
                                    cursor: 'pointer'
                                }}
                                onClick={() => handlePreset(amt)}
                            >
                                {amt >= 1000 ? `${amt / 1000}rb` : amt}
                            </button>
                        ))}
                    </div>
                    {errors.amount && <div style={{ color: 'var(--color-error)', fontSize: '0.75rem', marginTop: '0.5rem' }}>{errors.amount}</div>}
                    <p className="text-xs text-gray-400 mt-3 flex items-center gap-1" style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        <span className="material-icons-round text-sm" style={{ fontSize: '0.875rem', color: 'var(--color-primary)' }}>verified</span>
                        Minimum donasi Rp 1.000
                    </p>
                </section>

                {/* Section: Payment Method */}
                <section className="space-y-4" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <h2 className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider px-2" style={{ fontSize: '0.75rem', fontWeight: 500, color: 'var(--text-muted)', textTransform: 'uppercase', padding: '0 0.5rem' }}>Metode Pembayaran</h2>
                    <div className="bg-white dark:bg-white/5 rounded-2xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-800" style={{ backgroundColor: 'var(--bg-card)', borderRadius: '1rem', border: '1px solid var(--border-color)', overflow: 'hidden' }}>
                        {/* Option: QRIS */}
                        <label className="relative flex items-center p-5 cursor-pointer border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 transition-colors group" style={{ display: 'flex', alignItems: 'center', padding: '1.25rem', cursor: 'pointer', borderBottom: '1px solid var(--border-color)', position: 'relative' }}>
                            <input className="peer sr-only" name="payment" type="radio" checked={form.paymentMethod === 'qris'} onChange={() => handleChange('paymentMethod', 'qris')} style={{ position: 'absolute', opacity: 0 }} />
                            <div className="w-12 h-12 rounded-lg bg-gray-100 dark:bg-white/10 flex items-center justify-center mr-4 shrink-0" style={{ width: '3rem', height: '3rem', borderRadius: '0.75rem', backgroundColor: 'var(--bg-tertiary)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginRight: '1rem', flexShrink: 0 }}>
                                <span className="material-icons-round text-gray-800 dark:text-gray-200 text-2xl" style={{ fontSize: '1.5rem' }}>qr_code_scanner</span>
                            </div>
                            <div className="flex-1" style={{ flex: 1 }}>
                                <div className="flex justify-between items-center mb-1" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
                                    <span className="font-semibold text-gray-900 dark:text-white" style={{ fontWeight: 600, color: 'var(--text-primary)' }}>QRIS</span>
                                    <span className="bg-primary/20 text-primary-dark dark:text-primary text-[10px] font-bold px-2 py-0.5 rounded-full uppercase" style={{ backgroundColor: 'var(--color-primary-glow)', color: 'var(--color-primary-dark)', fontSize: '10px', fontWeight: 700, padding: '0.1rem 0.5rem', borderRadius: '10px', textTransform: 'uppercase' }}>Instant</span>
                                </div>
                                <p className="text-sm text-gray-500 dark:text-gray-400" style={{ margin: 0, fontSize: '0.875rem', color: 'var(--text-muted)' }}>Gopay, OVO, ShopeePay, LinkAja</p>
                            </div>
                            <div className={`w-6 h-6 rounded-full border-2 ml-4 flex items-center justify-center transition-all ${form.paymentMethod === 'qris' ? 'border-primary bg-primary' : 'border-gray-300'}`} style={{ width: '1.5rem', height: '1.5rem', borderRadius: '50%', border: '2px solid', marginLeft: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', borderColor: form.paymentMethod === 'qris' ? 'var(--color-primary)' : 'var(--border-color)', backgroundColor: form.paymentMethod === 'qris' ? 'var(--color-primary)' : 'transparent' }}>
                                {form.paymentMethod === 'qris' && <div className="w-2.5 h-2.5 bg-white rounded-full" style={{ width: '0.625rem', height: '0.625rem', backgroundColor: '#fff', borderRadius: '50%' }}></div>}
                            </div>
                        </label>

                        {/* Option: Virtual Account */}
                        <label className="relative flex items-center p-5 cursor-pointer hover:bg-gray-50 transition-colors group" style={{ display: 'flex', alignItems: 'center', padding: '1.25rem', cursor: 'pointer', position: 'relative' }}>
                            <input className="peer sr-only" name="payment" type="radio" checked={form.paymentMethod === 'va'} onChange={() => handleChange('paymentMethod', 'va')} style={{ position: 'absolute', opacity: 0 }} />
                            <div className="w-12 h-12 rounded-lg bg-gray-100 dark:bg-white/10 flex items-center justify-center mr-4 shrink-0" style={{ width: '3rem', height: '3rem', borderRadius: '0.75rem', backgroundColor: 'var(--bg-tertiary)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginRight: '1rem', flexShrink: 0 }}>
                                <span className="material-icons-round text-gray-800 dark:text-gray-200 text-2xl" style={{ fontSize: '1.5rem' }}>account_balance</span>
                            </div>
                            <div className="flex-1" style={{ flex: 1 }}>
                                <div className="flex justify-between items-center mb-1" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
                                    <span className="font-semibold text-gray-900 dark:text-white" style={{ fontWeight: 600, color: 'var(--text-primary)' }}>Transfer Bank (VA)</span>
                                </div>
                                <p className="text-sm text-gray-500 dark:text-gray-400" style={{ margin: 0, fontSize: '0.875rem', color: 'var(--text-muted)' }}>BSI, Mandiri, BCA, BRI</p>
                            </div>
                            <div className={`w-6 h-6 rounded-full border-2 ml-4 flex items-center justify-center transition-all ${form.paymentMethod === 'va' ? 'border-primary bg-primary' : 'border-gray-300'}`} style={{ width: '1.5rem', height: '1.5rem', borderRadius: '50%', border: '2px solid', marginLeft: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', borderColor: form.paymentMethod === 'va' ? 'var(--color-primary)' : 'var(--border-color)', backgroundColor: form.paymentMethod === 'va' ? 'var(--color-primary)' : 'transparent' }}>
                                {form.paymentMethod === 'va' && <div className="w-2.5 h-2.5 bg-white rounded-full" style={{ width: '0.625rem', height: '0.625rem', backgroundColor: '#fff', borderRadius: '50%' }}></div>}
                            </div>
                        </label>
                    </div>
                </section>

                {/* Section: Donor Data */}
                <section className="space-y-4" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <h2 className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider px-2" style={{ fontSize: '0.75rem', fontWeight: 500, color: 'var(--text-muted)', textTransform: 'uppercase', padding: '0 0.5rem' }}>Data Donatur</h2>
                    <div className="bg-white dark:bg-white/5 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-800 space-y-5" style={{ backgroundColor: 'var(--bg-card)', padding: '1.5rem', borderRadius: '1rem', border: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                        {/* Input Name */}
                        <div className="space-y-1" style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                            <label className="text-sm font-medium text-gray-700 dark:text-gray-300" style={{ fontSize: '0.875rem', fontWeight: 500 }}>Nama Lengkap</label>
                            <div className="relative" style={{ position: 'relative' }}>
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}>
                                    <span className="material-icons-round text-lg">person</span>
                                </span>
                                <input
                                    className={`w-full pl-11 pr-4 py-3 bg-gray-50 dark:bg-black/20 border rounded-full focus:ring-2 focus:ring-primary/50 outline-none transition-all ${errors.donorName ? 'border-red-500' : 'border-gray-200'}`}
                                    style={{ width: '100%', padding: '0.75rem 1rem 0.75rem 2.75rem', backgroundColor: 'var(--bg-tertiary)', border: `1px solid ${errors.donorName ? 'var(--color-error)' : 'var(--border-color)'}`, borderRadius: 'var(--radius-full)', outline: 'none' }}
                                    placeholder="Contoh: Abdullah"
                                    type="text"
                                    value={form.donorName}
                                    onChange={(e) => handleChange('donorName', e.target.value)}
                                />
                            </div>
                            {errors.donorName && <div style={{ color: 'var(--color-error)', fontSize: '0.75rem' }}>{errors.donorName}</div>}
                        </div>

                        {/* Input Contact */}
                        <div className="space-y-1" style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                            <label className="text-sm font-medium text-gray-700 dark:text-gray-300" style={{ fontSize: '0.875rem', fontWeight: 500 }}>Nomor WA atau Email</label>
                            <div className="relative" style={{ position: 'relative' }}>
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}>
                                    <span className="material-icons-round text-lg">alternate_email</span>
                                </span>
                                <input
                                    className={`w-full pl-11 pr-4 py-3 bg-gray-50 dark:bg-black/20 border rounded-full focus:ring-2 focus:ring-primary/50 outline-none transition-all ${errors.donorContact ? 'border-red-500' : 'border-gray-200'}`}
                                    style={{ width: '100%', padding: '0.75rem 1rem 0.75rem 2.75rem', backgroundColor: 'var(--bg-tertiary)', border: `1px solid ${errors.donorContact ? 'var(--color-error)' : 'var(--border-color)'}`, borderRadius: 'var(--radius-full)', outline: 'none' }}
                                    placeholder="0812xxx atau email@anda.com"
                                    type="text"
                                    value={form.donorContact}
                                    onChange={(e) => handleChange('donorContact', e.target.value)}
                                />
                            </div>
                            {errors.donorContact && <div style={{ color: 'var(--color-error)', fontSize: '0.75rem' }}>{errors.donorContact}</div>}
                        </div>

                        {/* Anonymous Toggle */}
                        <div className="flex items-center justify-between py-2" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.5rem 0' }}>
                            <div className="flex flex-col">
                                <span className="text-sm font-medium" style={{ fontSize: '0.875rem', fontWeight: 500 }}>Sembunyikan Nama</span>
                                <span className="text-xs text-gray-500" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Tampil sebagai Hamba Allah</span>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer" style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', cursor: 'pointer' }}>
                                <input type="checkbox" className="sr-only" checked={form.hideName} onChange={(e) => handleChange('hideName', e.target.checked)} style={{ position: 'absolute', opacity: 0 }} />
                                <div className={`w-11 h-6 rounded-full transition-all peer-checked:bg-primary ${form.hideName ? 'bg-primary' : 'bg-gray-200'}`} style={{ width: '2.75rem', height: '1.5rem', backgroundColor: form.hideName ? 'var(--color-primary)' : 'var(--border-color)', borderRadius: '1rem', position: 'relative' }}>
                                    <div className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-all ${form.hideName ? 'translate-x-full' : ''}`} style={{ position: 'absolute', top: '2px', left: '2px', width: '1.25rem', height: '1.25rem', backgroundColor: '#fff', borderRadius: '50%', transform: form.hideName ? 'translateX(1.25rem)' : 'translateX(0)' }}></div>
                                </div>
                            </label>
                        </div>

                        {/* Doa & Dukungan */}
                        <div className="space-y-1 pt-2" style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem', paddingTop: '0.5rem' }}>
                            <label className="text-sm font-medium text-gray-700 dark:text-gray-300" style={{ fontSize: '0.875rem', fontWeight: 500 }}>Doa &amp; Dukungan <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>(Opsional)</span></label>
                            <textarea
                                className="w-full p-4 bg-gray-50 dark:bg-black/20 border border-gray-200 dark:border-gray-700 rounded-2xl focus:ring-2 focus:ring-primary/50 outline-none transition-all resize-none text-sm"
                                style={{ width: '100%', padding: '1rem', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', borderRadius: '1rem', fontSize: '0.875rem', outline: 'none', resize: 'none' }}
                                placeholder="Tuliskan doa terbaikmu disini..."
                                rows="3"
                                value={form.message}
                                onChange={(e) => handleChange('message', e.target.value)}
                            ></textarea>
                        </div>
                    </div>
                </section>
            </main>

            {/* Sticky Footer */}
            <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/90 dark:bg-background-dark/90 backdrop-blur-lg border-t border-gray-200 dark:border-gray-800 z-40" style={{ position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: '480px', backgroundColor: 'rgba(255, 255, 255, 0.9)', backdropFilter: 'blur(12px)', borderTop: '1px solid var(--border-color)', padding: '1rem', zIndex: 40, boxShadow: '0 -4px 6px rgba(0,0,0,0.05)' }}>
                <div className="max-w-md mx-auto w-full flex flex-col gap-3" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    <div className="flex justify-between items-center px-1" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 0.25rem' }}>
                        <span className="text-sm text-gray-500" style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Total Donasi</span>
                        <span className="text-lg font-bold" style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--text-primary)' }}>{formatCurrency(getRawAmount())}</span>
                    </div>
                    <button
                        className="w-full bg-primary hover:bg-[#0fd651] active:scale-[0.98] text-gray-900 font-bold py-4 rounded-full shadow-lg shadow-primary/30 transition-all flex items-center justify-center gap-2 group"
                        style={{ width: '100%', backgroundColor: 'var(--color-primary)', border: 'none', color: '#000', fontWeight: 700, padding: '1rem', borderRadius: 'var(--radius-full)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', fontSize: '1rem', boxShadow: '0 8px 30px rgba(19, 236, 91, 0.3)' }}
                        onClick={handleSubmit}
                    >
                        LANJUT PEMBAYARAN
                        <span className="material-icons-round text-lg">arrow_forward</span>
                    </button>
                    <div className="flex justify-center items-center gap-1.5 text-[10px] text-gray-400" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.25rem', fontSize: '10px', color: 'var(--text-muted)' }}>
                        <span className="material-icons-round text-xs" style={{ fontSize: '0.75rem' }}>lock</span>
                        <span>Pembayaran aman &amp; terenkripsi</span>
                    </div>
                </div>
            </div>
        </div>
    )
}
