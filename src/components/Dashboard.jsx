import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { apiLogout, apiGetMe } from '../services/api'
import './Dashboard.css'

export default function Dashboard() {
    const navigate = useNavigate()
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        // Load user from localStorage first (instant), then verify with server
        const stored = localStorage.getItem('user')
        if (stored) setUser(JSON.parse(stored))

        apiGetMe()
            .then((data) => setUser(data.user))
            .catch(() => {
                localStorage.removeItem('token')
                localStorage.removeItem('user')
                navigate('/')
            })
            .finally(() => setLoading(false))
    }, [navigate])

    const handleLogout = async () => {
        await apiLogout()
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        navigate('/')
    }

    if (loading && !user) {
        return (
            <div className="dash-loading">
                <span className="spinner"></span>
            </div>
        )
    }

    return (
        <div className="dashboard">
            {/* Blobs */}
            <div className="blob blob-1"></div>
            <div className="blob blob-2"></div>
            <div className="blob blob-3"></div>

            <div className="dash-card">
                {/* Header */}
                <div className="dash-header">
                    <div className="dash-avatar">
                        {user?.name?.charAt(0).toUpperCase()}
                    </div>
                    <div className="dash-header-info">
                        <h1 className="dash-title">Welcome back 👋</h1>
                        <p className="dash-subtitle">{user?.name}</p>
                    </div>
                    <button id="logout-btn" className="logout-btn" onClick={handleLogout}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" />
                            <polyline points="16 17 21 12 16 7" />
                            <line x1="21" y1="12" x2="9" y2="12" />
                        </svg>
                        Sign Out
                    </button>
                </div>

                {/* Stats */}
                <div className="dash-stats">
                    <div className="stat-card">
                        <div className="stat-icon stat-icon-purple">
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
                                <circle cx="12" cy="7" r="4" />
                            </svg>
                        </div>
                        <div>
                            <p className="stat-label">Account</p>
                            <p className="stat-value">{user?.name}</p>
                        </div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon stat-icon-blue">
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <rect x="2" y="4" width="20" height="16" rx="3" />
                                <path d="M2 7l10 7 10-7" />
                            </svg>
                        </div>
                        <div>
                            <p className="stat-label">Email</p>
                            <p className="stat-value">{user?.email}</p>
                        </div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-icon stat-icon-pink">
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <rect x="3" y="4" width="18" height="18" rx="2" />
                                <path d="M16 2v4M8 2v4M3 10h18" />
                            </svg>
                        </div>
                        <div>
                            <p className="stat-label">Member Since</p>
                            <p className="stat-value">
                                {user?.createdAt
                                    ? new Date(user.createdAt).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
                                    : 'Today'}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Status */}
                <div className="dash-status">
                    <span className="status-dot"></span>
                    <span>Authenticated &amp; connected to backend</span>
                </div>
            </div>
        </div>
    )
}
