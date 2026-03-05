const express = require('express');
const { verifyBatch } = require('../controllers/patientController');
const router = express.Router();

// Changed to POST to accept payload with signature
router.post('/verify', verifyBatch);

module.exports = router;
