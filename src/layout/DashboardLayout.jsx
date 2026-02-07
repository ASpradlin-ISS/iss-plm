import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';
import './DashboardLayout.css';

const DashboardLayout = ({ children }) => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    // Auto-close on route change could be added here later

    const toggleSidebar = () => {
        setIsSidebarOpen(prev => !prev);
    };

    return (
        <div className="dashboard-layout">
            <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

            {/* Overlay for mobile sidebar */}
            {isSidebarOpen && (
                <div
                    className="sidebar-overlay"
                    onClick={() => setIsSidebarOpen(false)}
                />
            )}

            <div className="content-wrapper">
                <Topbar onMenuClick={toggleSidebar} />

                <main className="main-content">
                    <div className="container">
                        {children}
                    </div>
                </main>

                <footer className="footer">
                    <span>Copyright &copy; ISS Toolkit 2026</span>
                </footer>
            </div>
        </div>
    );
};

export default DashboardLayout;
