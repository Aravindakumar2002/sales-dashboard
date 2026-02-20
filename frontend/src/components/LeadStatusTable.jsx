import React from 'react';
import { motion } from 'framer-motion';

const LeadStatusTable = ({ data }) => {
    const getStatusClass = (status) => {
        switch (status.toLowerCase()) {
            case 'new': return 'badge-new';
            case 'converted': return 'badge-converted';
            case 'lost': return 'badge-lost';
            default: return 'badge-warning';
        }
    };

    return (
        <div className="glass-card table-section">
            <div className="section-header">
                <h3>Lead Status Distribution</h3>
                <button className="text-primary text-sm font-semibold">View Detailed Analytics</button>
            </div>

            <div className="table-wrapper">
                <table className="pro-table">
                    <thead>
                        <tr>
                            <th>Status Stage</th>
                            <th>Total Leads</th>
                            <th>Conversion Rate</th>
                            <th>Trend</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((item, index) => (
                            <motion.tr
                                key={index}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <td>
                                    <span className={`badge ${getStatusClass(item.status)}`}>
                                        {item.status}
                                    </span>
                                </td>
                                <td className="font-bold">{item.count}</td>
                                <td className="text-muted">
                                    {(Math.random() * 40 + 10).toFixed(1)}%
                                </td>
                                <td>
                                    <div className="sparkline">
                                        {[1, 2, 3, 4, 5].map(i => (
                                            <div key={i} className="spark-bar" style={{ height: Math.random() * 20 + 5 }} />
                                        ))}
                                    </div>
                                </td>
                            </motion.tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default LeadStatusTable;
