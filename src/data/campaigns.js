// Mock/demo data for campaigns
// In production, this would come from the backend API

export const campaigns = [
    {
        id: 1,
        title: 'Renovasi Masjid Al-Ikhlas Bekasi',
        type: 'mosque',
        organization: 'DKM Al-Ikhlas',
        verified: true,
        image: 'https://images.unsplash.com/photo-1585036156171-384164a8c696?w=600&h=400&fit=crop',
        description: 'Masjid Al-Ikhlas membutuhkan renovasi menyeluruh untuk atap yang sudah bocor dan lantai yang retak. Masjid ini melayani lebih dari 500 jamaah setiap harinya.',
        story: 'Masjid Al-Ikhlas telah berdiri selama 25 tahun dan menjadi pusat ibadah bagi masyarakat sekitar. Kondisi bangunan yang sudah tua membuat beberapa bagian memerlukan perbaikan mendesak. Atap yang bocor saat hujan membuat jamaah tidak nyaman beribadah. Lantai yang retak juga perlu diganti demi kenyamanan dan keselamatan jamaah.\n\nDengan bantuan para donatur, kami berharap dapat merenovasi masjid ini agar kembali layak dan nyaman untuk beribadah. Target renovasi meliputi penggantian atap, perbaikan lantai, pengecatan ulang, dan pemasangan AC baru.',
        target_amount: 150000000,
        collected_amount: 87500000,
        donor_count: 234,
        days_left: 45,
        area: 'Bekasi',
        category: 'Masjid',
        updates: [
            { date: '2026-02-20', text: 'Alhamdulillah, pengerjaan atap sudah dimulai minggu ini!' },
            { date: '2026-02-15', text: 'Material bangunan sudah dibeli, terima kasih para donatur.' },
        ],
        comments: [
            { name: 'Ahmad Rizki', amount: 500000, message: 'Semoga masjid cepat selesai direnovasi, Aamiin', time: '2 jam lalu', anonymous: false },
            { name: 'Hamba Allah', amount: 1000000, message: 'Bismillah, semoga menjadi amal jariyah', time: '5 jam lalu', anonymous: true },
            { name: 'Orang Baik', amount: 200000, message: 'Semoga berkah', time: '1 hari lalu', anonymous: true },
            { name: 'Siti Nurhaliza', amount: 100000, message: '', time: '2 hari lalu', anonymous: false },
            { name: 'Hamba Allah', amount: 50000, message: 'Amal jariyah untuk keluarga', time: '3 hari lalu', anonymous: true },
        ],
    },
    {
        id: 2,
        title: 'Pembangunan Panti Asuhan Cahaya Hati',
        type: 'orphanage',
        organization: 'Yayasan Cahaya Hati',
        verified: true,
        image: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=600&h=400&fit=crop',
        description: 'Membangun gedung baru untuk menampung 50 anak yatim piatu yang saat ini tinggal di gedung yang sudah tidak layak.',
        story: 'Panti Asuhan Cahaya Hati saat ini menampung 35 anak yatim piatu, namun gedung yang ada sudah sangat tidak layak. Dinding retak, atap bocor, dan fasilitas sanitasi yang buruk. Kami membutuhkan dana untuk membangun gedung baru yang lebih layak dan mampu menampung lebih banyak anak.\n\nGedung baru akan dilengkapi dengan kamar tidur yang nyaman, ruang belajar, perpustakaan, dan area bermain. Kami percaya lingkungan yang baik akan mendukung tumbuh kembang anak-anak menjadi generasi yang berkualitas.',
        target_amount: 300000000,
        collected_amount: 125000000,
        donor_count: 456,
        days_left: 90,
        area: 'Jakarta',
        category: 'Panti Asuhan',
        updates: [
            { date: '2026-02-18', text: 'Desain gedung baru sudah selesai dan disetujui!' },
        ],
        comments: [
            { name: 'Budi Santoso', amount: 2000000, message: 'Untuk anak-anak Indonesia yang lebih baik', time: '1 jam lalu', anonymous: false },
            { name: 'Hamba Allah', amount: 500000, message: 'Semoga bermanfaat', time: '3 jam lalu', anonymous: true },
            { name: 'Orang Baik', amount: 1000000, message: 'Ya Allah, berkahi anak-anak ini', time: '6 jam lalu', anonymous: true },
        ],
    },
    {
        id: 3,
        title: 'Masjid Nurul Iman - AC & Sound System',
        type: 'mosque',
        organization: 'DKM Nurul Iman',
        verified: true,
        image: 'https://images.unsplash.com/photo-1564769625905-50e93615e769?w=600&h=400&fit=crop',
        description: 'Pemasangan AC dan sound system baru untuk kenyamanan jamaah masjid.',
        story: 'Masjid Nurul Iman membutuhkan pemasangan AC dan sound system baru. Saat ini jamaah kepanasan saat sholat berjamaah, terutama di siang hari. Sound system yang ada juga sudah rusak dan suara imam tidak terdengar jelas.\n\nDengan AC dan sound system baru, diharapkan jamaah bisa beribadah dengan lebih khusyuk dan nyaman. Target dana mencakup pembelian 4 unit AC dan 1 set sound system lengkap.',
        target_amount: 50000000,
        collected_amount: 42000000,
        donor_count: 128,
        days_left: 15,
        area: 'Depok',
        category: 'Masjid',
        updates: [
            { date: '2026-02-22', text: 'Target hampir tercapai! Tinggal 16% lagi.' },
        ],
        comments: [
            { name: 'Hamba Allah', amount: 300000, message: 'Bismillah', time: '30 menit lalu', anonymous: true },
            { name: 'Dian Rahmawati', amount: 150000, message: 'Semoga masjid makin ramai jamaahnya', time: '4 jam lalu', anonymous: false },
        ],
    },
    {
        id: 4,
        title: 'Santunan Anak Yatim Ramadhan 2026',
        type: 'orphanage',
        organization: 'Rumah Yatim Indonesia',
        verified: true,
        image: 'https://images.unsplash.com/photo-1509099836639-18ba1795216d?w=600&h=400&fit=crop',
        description: 'Program santunan untuk 200 anak yatim menjelang bulan Ramadhan. Setiap anak akan mendapat paket sembako dan baju baru.',
        story: 'Menjelang bulan Ramadhan, kami ingin memberikan santunan kepada 200 anak yatim di wilayah Jabodetabek. Setiap anak akan menerima paket berisi sembako, baju baru, dan uang saku untuk keperluan sekolah.\n\nProgram ini telah berjalan selama 5 tahun dan terus mendapat dukungan dari masyarakat. Mari bersama-sama menyebarkan kebahagiaan di bulan suci Ramadhan.',
        target_amount: 100000000,
        collected_amount: 35000000,
        donor_count: 189,
        days_left: null,
        area: 'Jabodetabek',
        category: 'Panti Asuhan',
        updates: [],
        comments: [
            { name: 'Orang Baik', amount: 250000, message: 'Untuk adik-adik tercinta', time: '2 jam lalu', anonymous: true },
        ],
    },
    {
        id: 5,
        title: 'Masjid Raya Al-Muhajirin Tangerang',
        type: 'mosque',
        organization: 'DKM Al-Muhajirin',
        verified: false,
        image: 'https://images.unsplash.com/photo-1542816417-0983c9c9ad53?w=600&h=400&fit=crop',
        description: 'Perluasan area sholat lantai 2 untuk menampung lebih banyak jamaah Jumat.',
        story: 'Masjid Raya Al-Muhajirin mengalami peningkatan jumlah jamaah yang signifikan. Setiap Jumat, jamaah harus sholat di teras dan halaman karena kapasitas masjid tidak cukup. Kami membutuhkan dana untuk memperluas area sholat dengan membangun lantai 2.',
        target_amount: 500000000,
        collected_amount: 175000000,
        donor_count: 567,
        days_left: 120,
        area: 'Tangerang',
        category: 'Masjid',
        updates: [
            { date: '2026-02-10', text: 'Pondasi lantai 2 sudah selesai dikerjakan!' },
        ],
        comments: [
            { name: 'Hasan Abdullah', amount: 5000000, message: 'Semoga masjid ini menjadi ladang pahala bagi kita semua', time: '1 hari lalu', anonymous: false },
            { name: 'Hamba Allah', amount: 100000, message: '', time: '2 hari lalu', anonymous: true },
        ],
    },
    {
        id: 6,
        title: 'Beasiswa Pendidikan Anak Panti Harapan',
        type: 'orphanage',
        organization: 'Panti Harapan Bunda',
        verified: true,
        image: 'https://images.unsplash.com/photo-1497486751825-1233686d5d80?w=600&h=400&fit=crop',
        description: 'Program beasiswa untuk 30 anak panti asuhan yang berprestasi agar bisa melanjutkan pendidikan ke jenjang SMA dan kuliah.',
        story: 'Panti Harapan Bunda memiliki 30 anak yang berprestasi dan ingin melanjutkan pendidikan mereka. Namun, keterbatasan dana membuat mereka kesulitan untuk membayar biaya sekolah dan kuliah. Program beasiswa ini bertujuan untuk memastikan setiap anak mendapatkan kesempatan pendidikan yang layak.',
        target_amount: 200000000,
        collected_amount: 88000000,
        donor_count: 312,
        days_left: 60,
        area: 'Bandung',
        category: 'Panti Asuhan',
        updates: [
            { date: '2026-02-19', text: '10 anak sudah menerima beasiswa untuk semester depan!' },
        ],
        comments: [
            { name: 'Ibu Kartini', amount: 1000000, message: 'Pendidikan adalah kunci masa depan', time: '5 jam lalu', anonymous: false },
            { name: 'Orang Baik', amount: 200000, message: 'Semangat belajar nak!', time: '1 hari lalu', anonymous: true },
        ],
    },
]

export const areas = ['Semua', 'Jakarta', 'Bekasi', 'Depok', 'Tangerang', 'Bandung', 'Jabodetabek']
export const categories = ['Semua', 'Masjid', 'Panti Asuhan']

export function getCampaignById(id) {
    return campaigns.find(c => c.id === Number(id))
}

export function formatCurrency(amount) {
    if (!amount) return 'Rp 0'
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
    }).format(amount)
}

export function formatShortCurrency(amount) {
    if (!amount) return 'Rp 0'
    if (amount >= 1000000000) return `Rp ${(amount / 1000000000).toFixed(1)}M`
    if (amount >= 1000000) return `Rp ${(amount / 1000000).toFixed(1)} Jt`
    if (amount >= 1000) return `Rp ${(amount / 1000).toFixed(0)} Rb`
    return `Rp ${amount}`
}
