const express = require('express');
const { createBatch, getBatchById, updateBatchStatus } = require('../controllers/batchController');
const { protect, authorize } = require('../middleware/authMiddleware');
const router = express.Router();

router.route('/')
    .post(protect, authorize('MANUFACTURER'), createBatch);

router.route('/:id')
    .get(getBatchById);

router.route('/:id/status')
    .put(protect, updateBatchStatus);

module.exports = router;
