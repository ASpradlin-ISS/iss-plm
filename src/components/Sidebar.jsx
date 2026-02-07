import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Layers, FileText, Settings, X, Box } from 'lucide-react';
import './Sidebar.css';

const Sidebar = ({ isOpen, onClose }) => {
    const location = useLocation();

    // Helper to determine if a link is active
    const isActive = (path) => {
        if (path === '/') return location.pathname === '/';
        return location.pathname.startsWith(path);
    };

    return (
        <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
            <div className="sidebar-header">
                <div className="brand">
                    <Box className="brand-icon" size={24} />
                    <span className="brand-name">ISS Toolkit</span>
                </div>
                <button className="close-btn" onClick={onClose}>
                    <X size={20} />
                </button>
            </div>

            <nav className="sidebar-nav">
                <div className="nav-section">
                    <span className="nav-header">CORE</span>
                    <Link to="/" className={`nav-item ${isActive('/') ? 'active' : ''}`}>
                        <LayoutDashboard size={18} />
                        <span>Dashboard</span>
                    </Link>
                </div>

                <div className="nav-section">
                    <span className="nav-header">INTERFACE</span>
                    <Link to="/components" className={`nav-item ${isActive('/components') ? 'active' : ''}`}>
                        <Layers size={18} />
                        <span>Components</span>
                    </Link>
                    <Link to="/pages" className={`nav-item ${isActive('/pages') ? 'active' : ''}`}>
                        <FileText size={18} />
                        <span>Pages</span>
                    </Link>
                </div>

                <div className="nav-section">
                    <span className="nav-header">SYSTEM</span>
                    <Link to="/settings" className={`nav-item ${isActive('/settings') ? 'active' : ''}`}>
                        <Settings size={18} />
                        <span>Settings</span>
                    </Link>
                </div>
            </nav>

            <div className="sidebar-footer">
                <div className="user-mini">
                    <div className="avatar">A</div>
                    <div className="user-info">
                        <span className="name">Admin User</span>
                        <span className="role">Administrator</span>
                    </div>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
