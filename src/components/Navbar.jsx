import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, LayoutDashboard, History, Sparkles } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuth();
    const location = useLocation();

    const isActive = (path) => location.pathname === path;

    return (
        <nav className="navbar">
            <div className="container nav-container">
                <Link to="/" className="logo">
                    <Sparkles size={24} />
                    <span>GoalTracker</span>
                </Link>

                <div className="nav-links">
                    <Link
                        to="/"
                        className={`nav-link ${isActive('/') ? 'active' : ''}`}
                    >
                        <LayoutDashboard size={18} />
                        <span>Dashboard</span>
                    </Link>
                    <Link
                        to="/history"
                        className={`nav-link ${isActive('/history') ? 'active' : ''}`}
                    >
                        <History size={18} />
                        <span>History</span>
                    </Link>
                </div>

                <div className="user-actions">
                    <span style={{ color: 'var(--color-text-muted)' }}>Hello, <b>{user?.name}</b></span>
                    <button
                        onClick={logout}
                        className="logout-btn"
                        title="Logout"
                    >
                        <LogOut size={18} />
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
