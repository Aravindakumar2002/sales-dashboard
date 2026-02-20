import React from 'react';
import {
    BarChart3,
    Users,
    Settings,
    LogOut,
    PieChart,
    TrendingUp,
    Briefcase,
    X
} from 'lucide-react';

const Sidebar = ({ activeTab, setActiveTab, isOpen, setIsOpen }) => {
    const menuItems = [
        { id: 'dashboard', icon: BarChart3, label: 'Dashboard' },
        { id: 'leads', icon: Users, label: 'Leads' },
        { id: 'reports', icon: PieChart, label: 'Reports' },
        { id: 'sales', icon: TrendingUp, label: 'Sales Performance' },
        { id: 'settings', icon: Settings, label: 'Settings' },
    ];

    return (
        <aside className={`sidebar-container ${isOpen ? 'open' : ''}`}>
            <div className="sidebar-logo">
                <div className="logo-box">
                    <Briefcase size={20} className="text-white" />
                </div>
                <h2>SalesPro</h2>
                <button
                    className="mobile-close-btn"
                    onClick={() => setIsOpen(false)}
                >
                    <X size={20} />
                </button>
            </div>

            <nav className="sidebar-nav">
                {menuItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => {
                            setActiveTab(item.id);
                            if (window.innerWidth <= 992) setIsOpen(false);
                        }}
                        className={`nav-link ${activeTab === item.id ? 'active' : ''}`}
                    >
                        <item.icon size={20} />
                        <span>{item.label}</span>
                    </button>
                ))}
            </nav>

            <div className="sidebar-footer">
                <button className="nav-link logout">
                    <LogOut size={20} />
                    <span>Sign Out</span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
