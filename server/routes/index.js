const express = require('express');
const campaignRoutes = require('./campaignRoutes');
const { getStats, addStat } = require('../controllers/statsController');

const router = express.Router();

router.use('/campaigns', campaignRoutes);
router.get('/campaigns/:id/stats', getStats);
router.post('/campaigns/:id/stats', addStat);

module.exports = router;