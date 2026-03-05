const express = require('express');
const { getRegulatorBatchHistory } = require('../controllers/regulatorController');
const { protect, authorize } = require('../middleware/authMiddleware');
const router = express.Router();

router.get('/batch-history/:batchHash', protect, authorize('REGULATOR', 'SUPER_ADMIN'), getRegulatorBatchHistory);

module.exports = router;
