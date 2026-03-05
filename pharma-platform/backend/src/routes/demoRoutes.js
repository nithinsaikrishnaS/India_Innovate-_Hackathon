const express = require('express');
const { generateBatch, triggerBreach, resetData } = require('../controllers/demoController');
const router = express.Router();

router.post('/generate-batch', generateBatch);
router.post('/trigger-breach', triggerBreach);
router.post('/reset', resetData);

module.exports = router;
