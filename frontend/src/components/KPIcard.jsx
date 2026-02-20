import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

const KPICard = ({ title, value, prefix = '', icon: Icon, color, trend = 0 }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card kpi-card-pro"
        >
            <div className="kpi-header">
                <div className={`icon-wrapper ${color}`}>
                    <Icon size={22} />
                </div>
                <div className={`trend-badge ${trend >= 0 ? 'up' : 'down'}`}>
                    {trend >= 0 ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                    <span>{Math.abs(trend)}%</span>
                </div>
            </div>

            <div className="kpi-body">
                <h3 className="text-muted">{title}</h3>
                <p className="kpi-value">
                    {prefix}{typeof value === 'number' ? value.toLocaleString() : value}
                </p>
            </div>

            <div className="kpi-footer">
                <div className="progress-bg">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: '70%' }}
                        className={`progress-fill ${color}`}
                    />
                </div>
                <span className="text-muted-xs">vs last period</span>
            </div>
        </motion.div>
    );
};

export default KPICard;
