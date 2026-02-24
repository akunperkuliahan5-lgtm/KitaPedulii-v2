import { useState, useEffect, useCallback, useRef } from 'react'
import { cities, findNearestCity } from '../data/cities'

const CACHE_KEY = 'kitapeduli_prayer_cache'
const CITY_KEY = 'kitapeduli_selected_city'
const CACHE_DURATION = 24 * 60 * 60 * 1000 // 24 hours

// Aladhan API - Method 20 = Kemenag RI
const API_BASE = 'https://api.aladhan.com/v1'

function getCacheKey(cityId, year, month) {
    return `${cityId}_${year}_${month}`
}

function getCache(key) {
    try {
        const cache = JSON.parse(localStorage.getItem(CACHE_KEY) || '{}')
        const entry = cache[key]
        if (entry && Date.now() - entry.timestamp < CACHE_DURATION) {
            return entry.data
        }
    } catch { }
    return null
}

function setCache(key, data) {
    try {
        const cache = JSON.parse(localStorage.getItem(CACHE_KEY) || '{}')
        // Limit cache size - keep only last 5 entries
        const keys = Object.keys(cache)
        if (keys.length > 5) {
            delete cache[keys[0]]
        }
        cache[key] = { data, timestamp: Date.now() }
        localStorage.setItem(CACHE_KEY, JSON.stringify(cache))
    } catch { }
}

export function usePrayerTimes() {
    const [city, setCity] = useState(() => {
        try {
            const saved = localStorage.getItem(CITY_KEY)
            return saved ? JSON.parse(saved) : cities[0] // Default Jakarta
        } catch {
            return cities[0]
        }
    })
    const [todayTimes, setTodayTimes] = useState(null)
    const [monthSchedule, setMonthSchedule] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [countdown, setCountdown] = useState({ text: '', targetName: '', seconds: 0 })
    const [geoStatus, setGeoStatus] = useState('idle') // idle | detecting | done | denied
    const countdownRef = useRef(null)

    // Save city preference
    const selectCity = useCallback((newCity) => {
        setCity(newCity)
        localStorage.setItem(CITY_KEY, JSON.stringify(newCity))
    }, [])

    // Detect location via Geolocation API
    const detectLocation = useCallback(() => {
        if (!navigator.geolocation) {
            setGeoStatus('denied')
            return
        }
        setGeoStatus('detecting')
        navigator.geolocation.getCurrentPosition(
            (pos) => {
                const nearest = findNearestCity(pos.coords.latitude, pos.coords.longitude)
                selectCity(nearest)
                setGeoStatus('done')
            },
            () => {
                setGeoStatus('denied')
            },
            { timeout: 10000, maximumAge: 300000 }
        )
    }, [selectCity])

    // Fetch prayer times from Aladhan API
    const fetchPrayerTimes = useCallback(async (targetCity, date) => {
        const year = date.getFullYear()
        const month = date.getMonth() + 1
        const cacheKey = getCacheKey(targetCity.id, year, month)

        // Check cache first
        const cached = getCache(cacheKey)
        if (cached) return cached

        try {
            // Fetch monthly calendar from Aladhan
            const url = `${API_BASE}/calendar/${year}/${month}?latitude=${targetCity.lat}&longitude=${targetCity.lng}&method=20&shafaq=general`
            const res = await fetch(url)
            if (!res.ok) throw new Error('API error')
            const json = await res.json()

            if (json.code === 200 && json.data) {
                const schedule = json.data.map(day => ({
                    date: day.date.gregorian.date, // DD-MM-YYYY
                    dateISO: `${day.date.gregorian.year}-${day.date.gregorian.month.number.toString().padStart(2, '0')}-${day.date.gregorian.day.padStart(2, '0')}`,
                    hijri: `${day.date.hijri.day} ${day.date.hijri.month.en} ${day.date.hijri.year}`,
                    hijriMonth: day.date.hijri.month.en,
                    dayName: day.date.gregorian.weekday.en,
                    imsak: day.timings.Imsak?.split(' ')[0] || '--:--',
                    subuh: day.timings.Fajr?.split(' ')[0] || '--:--',
                    syuruq: day.timings.Sunrise?.split(' ')[0] || '--:--',
                    dzuhur: day.timings.Dhuhr?.split(' ')[0] || '--:--',
                    ashar: day.timings.Asr?.split(' ')[0] || '--:--',
                    maghrib: day.timings.Maghrib?.split(' ')[0] || '--:--',
                    isya: day.timings.Isha?.split(' ')[0] || '--:--',
                }))

                // Cache the result
                setCache(cacheKey, schedule)
                return schedule
            }
            throw new Error('Invalid API response')
        } catch (err) {
            throw err
        }
    }, [])

    // Load prayer times
    useEffect(() => {
        let cancelled = false
        const load = async () => {
            setLoading(true)
            setError(null)
            try {
                const now = new Date()
                const schedule = await fetchPrayerTimes(city, now)
                if (cancelled) return

                setMonthSchedule(schedule)

                // Find today's entry
                const todayStr = `${now.getFullYear()}-${(now.getMonth() + 1).toString().padStart(2, '0')}-${now.getDate().toString().padStart(2, '0')}`
                const today = schedule.find(d => d.dateISO === todayStr)
                setTodayTimes(today || null)
            } catch (err) {
                if (!cancelled) {
                    setError('Gagal memuat jadwal sholat. Periksa koneksi internet Anda.')
                    console.error('Prayer times error:', err)
                }
            }
            if (!cancelled) setLoading(false)
        }
        load()
        return () => { cancelled = true }
    }, [city, fetchPrayerTimes])

    // Countdown timer to next prayer
    useEffect(() => {
        if (!todayTimes) return

        const updateCountdown = () => {
            const now = new Date()
            const prayers = [
                { name: 'Imsak', time: todayTimes.imsak },
                { name: 'Subuh', time: todayTimes.subuh },
                { name: 'Syuruq', time: todayTimes.syuruq },
                { name: 'Dzuhur', time: todayTimes.dzuhur },
                { name: 'Ashar', time: todayTimes.ashar },
                { name: 'Maghrib', time: todayTimes.maghrib },
                { name: 'Isya', time: todayTimes.isya },
            ]

            for (const prayer of prayers) {
                const [h, m] = prayer.time.split(':').map(Number)
                const prayerDate = new Date(now)
                prayerDate.setHours(h, m, 0, 0)

                const diff = prayerDate - now
                if (diff > 0) {
                    const totalSec = Math.floor(diff / 1000)
                    const hours = Math.floor(totalSec / 3600)
                    const mins = Math.floor((totalSec % 3600) / 60)
                    const secs = totalSec % 60

                    let text = ''
                    if (hours > 0) text = `${hours}j ${mins}m ${secs}d`
                    else if (mins > 0) text = `${mins}m ${secs}d`
                    else text = `${secs}d`

                    setCountdown({
                        text,
                        targetName: prayer.name,
                        targetTime: prayer.time,
                        seconds: totalSec,
                        isMaghrib: prayer.name === 'Maghrib',
                    })
                    return
                }
            }

            // All prayers passed, show next day Imsak
            setCountdown({
                text: 'Besok',
                targetName: 'Imsak',
                targetTime: todayTimes.imsak,
                seconds: 0,
                isMaghrib: false,
            })
        }

        updateCountdown()
        countdownRef.current = setInterval(updateCountdown, 1000)
        return () => clearInterval(countdownRef.current)
    }, [todayTimes])

    // Try geolocation on first load if no saved city
    useEffect(() => {
        const saved = localStorage.getItem(CITY_KEY)
        if (!saved) {
            detectLocation()
        }
    }, [detectLocation])

    return {
        city,
        cities,
        selectCity,
        detectLocation,
        geoStatus,
        todayTimes,
        monthSchedule,
        loading,
        error,
        countdown,
    }
}
