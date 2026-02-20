const leads = require('../data/leads');
const { isWithinInterval, subDays, parseISO, format } = require('date-fns');

// Helper to filter by range
const filterByDays = (data, days) => {
    const now = new Date();
    const startDate = subDays(now, parseInt(days));
    return data.filter(item => {
        const itemDate = parseISO(item.date);
        return itemDate >= startDate && itemDate <= now;
    });
};

exports.getKPIs = (req, res) => {
    const range = req.query.range || 30;
    const filteredLeads = filterByDays(leads, range);

    const totalLeads = filteredLeads.length;
    // Contacted leads: usually means any lead that has been reached (Contacted, Follow Up, Appointment Booked, Converted)
    const contactedLeads = filteredLeads.filter(l =>
        ["Contacted", "Follow Up", "Appointment Booked", "Converted"].includes(l.status)
    ).length;
    const salesClosed = filteredLeads.filter(l => l.status === "Converted").length;
    const totalRevenue = filteredLeads.reduce((acc, l) => acc + l.revenue, 0);

    res.json({
        totalLeads,
        contactedLeads,
        salesClosed,
        totalRevenue
    });
};

exports.getLeadStatus = (req, res) => {
    const range = req.query.range || 30;
    const filteredLeads = filterByDays(leads, range);

    const statuses = ["New", "Contacted", "Follow Up", "Appointment Booked", "Converted", "Lost"];

    const result = statuses.map(status => ({
        status,
        count: filteredLeads.filter(l => l.status === status).length
    }));

    res.json(result);
};

exports.getSalesTrend = (req, res) => {
    const range = req.query.range || 30;
    const filteredLeads = filterByDays(leads, range).filter(l => l.status === "Converted");

    // Group by date
    const trendMap = filteredLeads.reduce((acc, l) => {
        const dateStr = format(parseISO(l.date), 'yyyy-MM-dd');
        acc[dateStr] = (acc[dateStr] || 0) + l.revenue;
        return acc;
    }, {});

    // Convert to array and sort
    const result = Object.keys(trendMap)
        .sort()
        .map(date => ({
            date,
            revenue: trendMap[date]
        }));

    res.json(result);
};

exports.getLeads = (req, res) => {
    const range = req.query.range || 30;
    const filteredLeads = filterByDays(leads, range);
    res.json(filteredLeads);
};
