import React from 'react';
import { Search, Bell, User, Calendar, Menu } from 'lucide-react';

const Header = ({ title, onMenuClick }) => {
    return (
        <header className="main-header">
            <div className="header-left">
                <button className="mobile-menu-btn" onClick={onMenuClick}>
                    <Menu size={20} />
                </button>
                <div>
                    <h1>{title}</h1>
                    <p className="text-muted text-sm hidden-mobile">Monitor your sales pipeline</p>
                </div>
            </div>

            <div className="header-right">
                <div className="search-bar glass hidden-tablet">
                    <Search size={18} className="text-muted" />
                    <input type="text" placeholder="Search leads..." />
                </div>

                <div className="header-actions-group flex items-center gap-3">
                    <button className="icon-btn glass">
                        <Bell size={18} />
                        <span className="notification-dot"></span>
                    </button>

                    <div className="user-profile glass">
                        <div className="avatar">JD</div>
                        <div className="user-info hidden-mobile">
                            <span className="user-name">John Doe</span>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
