const { subDays, startOfDay, formatISO } = require('date-fns');

const statuses = [
    "New",
    "Contacted",
    "Follow Up",
    "Appointment Booked",
    "Converted",
    "Lost"
];

const sources = ["Google Ads", "Organic Search", "LinkedIn", "Referral", "Email Campaign"];
const owners = ["Alex Rivera", "Sarah Chen", "Michael Scott", "Elena Rodriguez"];

const generateLeads = (count = 100) => {
    const leads = [];
    const now = new Date();

    for (let i = 1; i <= count; i++) {
        const status = statuses[Math.floor(Math.random() * statuses.length)];
        const daysAgo = Math.floor(Math.random() * 45); // 45 days of data
        const date = subDays(now, daysAgo);

        const revenue = status === "Converted" ? Math.floor(Math.random() * 8000) + 2000 : 0;

        leads.push({
            id: i,
            name: `Client ${i}`,
            email: `client${i}@example.com`,
            status: status,
            revenue: revenue,
            source: sources[Math.floor(Math.random() * sources.length)],
            owner: owners[Math.floor(Math.random() * owners.length)],
            date: date.toISOString(),
            score: Math.floor(Math.random() * 100), // Lead score feature
        });
    }
    return leads;
};

const leads = generateLeads(150);

module.exports = leads;
