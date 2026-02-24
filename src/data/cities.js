// Indonesian cities for prayer times
// Used as fallback when geolocation is unavailable
export const cities = [
    { id: 'jakarta', name: 'Jakarta', lat: -6.2088, lng: 106.8456 },
    { id: 'bandung', name: 'Bandung', lat: -6.9175, lng: 107.6191 },
    { id: 'surabaya', name: 'Surabaya', lat: -7.2575, lng: 112.7521 },
    { id: 'semarang', name: 'Semarang', lat: -6.9666, lng: 110.4196 },
    { id: 'yogyakarta', name: 'Yogyakarta', lat: -7.7956, lng: 110.3695 },
    { id: 'medan', name: 'Medan', lat: 3.5952, lng: 98.6722 },
    { id: 'makassar', name: 'Makassar', lat: -5.1477, lng: 119.4327 },
    { id: 'palembang', name: 'Palembang', lat: -2.9761, lng: 104.7754 },
    { id: 'bekasi', name: 'Bekasi', lat: -6.2383, lng: 106.9756 },
    { id: 'depok', name: 'Depok', lat: -6.4025, lng: 106.7942 },
    { id: 'tangerang', name: 'Tangerang', lat: -6.1702, lng: 106.6403 },
    { id: 'bogor', name: 'Bogor', lat: -6.5971, lng: 106.8060 },
    { id: 'malang', name: 'Malang', lat: -7.9666, lng: 112.6326 },
    { id: 'denpasar', name: 'Denpasar', lat: -8.6705, lng: 115.2126 },
    { id: 'balikpapan', name: 'Balikpapan', lat: -1.2379, lng: 116.8529 },
    { id: 'padang', name: 'Padang', lat: -0.9471, lng: 100.4172 },
    { id: 'banjarmasin', name: 'Banjarmasin', lat: -3.3186, lng: 114.5944 },
    { id: 'pontianak', name: 'Pontianak', lat: -0.0263, lng: 109.3425 },
    { id: 'manado', name: 'Manado', lat: 1.4748, lng: 124.8421 },
    { id: 'pekanbaru', name: 'Pekanbaru', lat: 0.5071, lng: 101.4478 },
    { id: 'lampung', name: 'Bandar Lampung', lat: -5.3971, lng: 105.2668 },
    { id: 'solo', name: 'Solo', lat: -7.5755, lng: 110.8243 },
    { id: 'cirebon', name: 'Cirebon', lat: -6.7320, lng: 108.5523 },
    { id: 'serang', name: 'Serang', lat: -6.1103, lng: 106.1640 },
    { id: 'aceh', name: 'Banda Aceh', lat: 5.5483, lng: 95.3238 },
    { id: 'mataram', name: 'Mataram', lat: -8.5833, lng: 116.1167 },
    { id: 'ambon', name: 'Ambon', lat: -3.6954, lng: 128.1814 },
    { id: 'jayapura', name: 'Jayapura', lat: -2.5916, lng: 140.6690 },
    { id: 'kupang', name: 'Kupang', lat: -10.1772, lng: 123.6070 },
    { id: 'samarinda', name: 'Samarinda', lat: -0.4948, lng: 117.1436 },
]

export function findNearestCity(lat, lng) {
    let nearest = cities[0]
    let minDist = Infinity
    for (const city of cities) {
        const dist = Math.sqrt(
            Math.pow(city.lat - lat, 2) + Math.pow(city.lng - lng, 2)
        )
        if (dist < minDist) {
            minDist = dist
            nearest = city
        }
    }
    return nearest
}
