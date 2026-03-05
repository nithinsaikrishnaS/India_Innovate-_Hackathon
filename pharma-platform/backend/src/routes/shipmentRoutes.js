const express = require('express');
const { transferShipment } = require('../controllers/shipmentController');
const { protect } = require('../middleware/authMiddleware');
const router = express.Router();

router.post('/transfer', protect, transferShipment);

module.exports = router;
