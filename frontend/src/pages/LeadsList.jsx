import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Search, Filter, Download, MoreHorizontal } from 'lucide-react';

const LeadsList = ({ range }) => {
    const [leads, setLeads] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const fetchLeads = async () => {
            try {
                const response = await axios.get(`http://localhost:5000/api/dashboard/leads?range=${range}`);
                setLeads(response.data || []);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchLeads();
    }, [range]);

    const filteredLeads = leads.filter(lead =>
        lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lead.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="leads-view">
            <div className="view-actions glass mb-6">
                <div className="search-box">
                    <Search size={18} />
                    <input
                        type="text"
                        placeholder="Search by name, email..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="flex gap-3">
                    <button className="icon-btn glass"><Filter size={18} /></button>
                    <button className="btn-secondary glass flex items-center gap-2">
                        <Download size={18} /> Export
                    </button>
                    <button className="btn-primary">Add Lead</button>
                </div>
            </div>

            <div className="glass-card overflow-hidden">
                <table className="pro-table">
                    <thead>
                        <tr>
                            <th>Lead Name</th>
                            <th>Status</th>
                            <th>Source</th>
                            <th>Owner</th>
                            <th>Score</th>
                            <th>Revenue</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredLeads.map((lead, index) => (
                            <motion.tr
                                key={lead.id}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: index * 0.05 }}
                            >
                                <td>
                                    <div className="lead-identity">
                                        <div className="lead-avatar">{lead.name.charAt(0)}</div>
                                        <div>
                                            <p className="font-bold">{lead.name}</p>
                                            <p className="text-muted-xs">{lead.email}</p>
                                        </div>
                                    </div>
                                </td>
                                <td>
                                    <span className={`badge badge-${lead.status.toLowerCase().replace(' ', '-')}`}>
                                        {lead.status}
                                    </span>
                                </td>
                                <td className="text-muted">{lead.source}</td>
                                <td>
                                    <div className="owner-tag">
                                        <div className="owner-dot"></div>
                                        {lead.owner}
                                    </div>
                                </td>
                                <td>
                                    <div className="score-badge" style={{ color: lead.score > 70 ? '#10b981' : lead.score > 40 ? '#f59e0b' : '#ef4444' }}>
                                        {lead.score}
                                    </div>
                                </td>
                                <td className="font-semibold">${lead.revenue.toLocaleString()}</td>
                                <td><button className="text-muted"><MoreHorizontal size={18} /></button></td>
                            </motion.tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default LeadsList;
