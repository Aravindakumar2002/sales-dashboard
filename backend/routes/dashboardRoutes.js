const express = require('express');
const router = express.Router();
const dashboardController = require('../controllers/dashboardController');

router.get('/kpis', dashboardController.getKPIs);
router.get('/lead-status', dashboardController.getLeadStatus);
router.get('/sales-trend', dashboardController.getSalesTrend);
router.get('/leads', dashboardController.getLeads);

module.exports = router;
