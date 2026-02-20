import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    fetchKPIs,
    fetchLeadStatus,
    fetchSalesTrend
} from '../services/api';

import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import KPICard from '../components/KPIcard';
import LeadStatusTable from '../components/LeadStatusTable';
import SalesTrendChart from '../components/SalesTrendChart';
import LeadsList from './LeadsList';
import DateFilter from '../components/DateFilter';
import Loader from '../components/Loader';
import EmptyState from '../components/EmptyState';

import { Users, DollarSign, Target, Zap } from 'lucide-react';

const Dashboard = () => {
    const [activeTab, setActiveTab] = useState('dashboard');
    const [range, setRange] = useState('30');
    const [kpis, setKpis] = useState(null);
    const [statusData, setStatusData] = useState([]);
    const [trendData, setTrendData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    const loadData = async () => {
        setLoading(true);
        try {
            const [kpiRes, statusRes, trendRes] = await Promise.all([
                fetchKPIs(range),
                fetchLeadStatus(range),
                fetchSalesTrend(range)
            ]);
            setKpis(kpiRes.data);
            setStatusData(statusRes.data);
            setTrendData(trendRes.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadData();
    }, [range]);

    const handleOverlayClick = () => {
        setIsSidebarOpen(false);
    };

    return (
        <div className="App">
            <AnimatePresence>
                {isSidebarOpen && (
                    <motion.div
                        className="mobile-overlay"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={handleOverlayClick}
                    />
                )}
            </AnimatePresence>

            <Sidebar
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                isOpen={isSidebarOpen}
                setIsOpen={setIsSidebarOpen}
            />

            <main className="main-wrapper">
                <Header
                    title={activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
                    onMenuClick={() => setIsSidebarOpen(true)}
                />

                <AnimatePresence mode="wait">
                    {loading ? (
                        <Loader key="loader" />
                    ) : activeTab === 'dashboard' ? (
                        <motion.div
                            key="dashboard"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                        >
                            <div className="section-title-row">
                                <h2 className="text-xl font-bold">Executive Overview</h2>
                                <DateFilter range={range} setRange={setRange} />
                            </div>

                            {kpis && kpis.totalLeads > 0 ? (
                                <>
                                    <div className="kpi-grid-pro">
                                        <KPICard
                                            title="Total Leads"
                                            value={kpis.totalLeads}
                                            icon={Users}
                                            color="indigo"
                                            trend={12}
                                        />
                                        <KPICard
                                            title="Contacted"
                                            value={kpis.contactedLeads}
                                            icon={Zap}
                                            color="blue"
                                            trend={8}
                                        />
                                        <KPICard
                                            title="Sales Closed"
                                            value={kpis.salesClosed}
                                            icon={Target}
                                            color="emerald"
                                            trend={5}
                                        />
                                        <KPICard
                                            title="Net Revenue"
                                            value={kpis.totalRevenue}
                                            prefix="$"
                                            icon={DollarSign}
                                            color="amber"
                                            trend={14}
                                        />
                                    </div>

                                    <div className="dashboard-main-grid">
                                        <SalesTrendChart data={trendData} />
                                        <LeadStatusTable data={statusData} />
                                    </div>
                                </>
                            ) : (
                                <EmptyState />
                            )}
                        </motion.div>
                    ) : (
                        <div className="empty-state-card glass-card">
                            <h3>Module Coming Soon</h3>
                            <p className="text-muted">The {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} module is currently under development.</p>
                            <button
                                onClick={() => setActiveTab('dashboard')}
                                className="btn-primary mt-4"
                            >
                                Back to Dashboard
                            </button>
                        </div>
                    )}
                </AnimatePresence>
            </main>
        </div>
    );
};

export default Dashboard;
