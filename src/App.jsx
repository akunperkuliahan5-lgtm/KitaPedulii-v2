import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import CampaignDetail from './pages/CampaignDetail'
import DonationFormPage from './pages/DonationFormPage'
import PaymentPage from './pages/PaymentPage'
import PaymentStatus from './pages/PaymentStatus'
import PrayerTimesPage from './pages/PrayerTimesPage'
import LoginPage from './pages/LoginPage'
import RoleSelectionPage from './pages/RoleSelectionPage'
import RegisterDonatur from './pages/RegisterDonatur'
import RegisterPengelola from './pages/RegisterPengelola'
import AdminDashboard from './pages/AdminDashboard'
import ProfilePage from './pages/ProfilePage'

function App() {
    return (
        <div className="app-shell">
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/role-selection" element={<RoleSelectionPage />} />
                <Route path="/register/donatur" element={<RegisterDonatur />} />
                <Route path="/register/pengelola" element={<RegisterPengelola />} />
                <Route path="/admin/dashboard" element={<AdminDashboard />} />
                <Route path="/campaign/:id" element={<CampaignDetail />} />
                <Route path="/donate/:id" element={<DonationFormPage />} />
                <Route path="/payment/:id" element={<PaymentPage />} />
                <Route path="/status/:status" element={<PaymentStatus />} />
                <Route path="/jadwal" element={<PrayerTimesPage />} />
                <Route path="/profile" element={<ProfilePage />} />
            </Routes>
        </div>
    )
}

export default App
