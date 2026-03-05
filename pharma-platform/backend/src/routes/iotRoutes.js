const express = require('express');
const { updateTemperature, getAllAlerts, getBatchAlerts } = require('../controllers/iotController');
const { protect } = require('../middleware/authMiddleware');
const router = express.Router();

// Sensor endpoint (In production, use API Key middleware)
router.post('/update-temperature', updateTemperature);

// Dashboard endpoints
router.get('/alerts', protect, getAllAlerts);
router.get('/batch/:batchHash/alerts', protect, getBatchAlerts);

module.exports = router;
