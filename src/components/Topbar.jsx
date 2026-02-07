import React from 'react';
import { Menu, Search, Bell, Sun, Moon } from 'lucide-react';
import './Topbar.css';

const Topbar = ({ onMenuClick, isDarkMode, toggleTheme }) => {
    return (
        <header className="topbar">
            <button className="menu-btn" onClick={onMenuClick}>
                <Menu size={24} />
            </button>

            <div className="search-bar">
                <Search size={20} className="search-icon" />
                <input type="text" placeholder="Search for..." />
            </div>

            <div className="topbar-actions">
                {/* <button className="action-btn" onClick={toggleTheme} aria-label="Toggle Theme">
          {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button> */}

                <button className="action-btn badge-container">
                    <Bell size={20} />
                    <span className="badge">3+</span>
                </button>

                <div className="divider"></div>

                <button className="profile-btn">
                    <span className="profile-name">Douglas McGee</span>
                    <img
                        src="https://api.dicebear.com/7.x/avataaars/svg?seed=Douglas"
                        alt="Profile"
                        className="profile-img"
                    />
                </button>
            </div>
        </header>
    );
};

export default Topbar;
