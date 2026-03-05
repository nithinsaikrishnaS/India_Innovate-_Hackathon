const DrugBatch = require('../models/DrugBatch');
const blockchainService = require('../services/blockchainService');
const crypto = require('crypto');
const QRCode = require('qrcode');

// @desc    Create new drug batch
// @route   POST /api/batch
// @access  Private/Manufacturer
exports.createBatch = async (req, res) => {
    const { batchNumber, medicineName, expiryDate, composition } = req.body;

    try {
        // 1. Generate unique hash for blockchain
        const salt = crypto.randomBytes(16).toString('hex');
        const batchHash = crypto.createHash('sha256')
            .update(`${batchNumber}-${medicineName}-${salt}`)
            .digest('hex');

        const formattedHash = `0x${batchHash}`;

        // 2. Digital Signature for QR (Tamper Protection)
        // In a real app, use a private key. For MVP, we use HMAC with JWT_SECRET.
        const signature = crypto.createHmac('sha256', process.env.JWT_SECRET)
            .update(formattedHash)
            .digest('hex');

        const qrPayload = JSON.stringify({ batchHash: formattedHash, signature });
        const qrCodeDataURL = await QRCode.toDataURL(qrPayload);

        // 3. Call Blockchain Service
        const txHash = await blockchainService.createBatch(formattedHash, 'CREATED');

        // 4. Store in MongoDB
        const batch = new DrugBatch({
            batchNumber,
            medicineName,
            expiryDate,
            composition,
            batchHash: formattedHash,
            manufacturer: req.user._id,
            currentOwnerWallet: req.user.walletAddress,
            status: 'CREATED',
            qrCode: qrCodeDataURL // Stores the actual image data
        });

        const savedBatch = await batch.save();

        res.status(201).json({
            success: true,
            batch: savedBatch,
            blockchainTx: txHash,
            signature // Return signature for verification
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get batch by ID (QR Scan)
// @route   GET /api/batch/:id
// @access  Public
exports.getBatchById = async (req, res) => {
    try {
        const batch = await DrugBatch.findById(req.params.id).populate('manufacturer', 'name walletAddress');
        if (batch) {
            res.json(batch);
        } else {
            res.status(404).json({ message: 'Batch not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Update batch status (IoT/Transfer)
// @route   PUT /api/batch/:id/status
// @access  Private
exports.updateBatchStatus = async (req, res) => {
    const { status, alertFlag } = req.body;

    try {
        const batch = await DrugBatch.findById(req.params.id);

        if (batch) {
            batch.status = status || batch.status;
            if (alertFlag !== undefined) batch.onChainAlert = alertFlag;

            const updatedBatch = await batch.save();
            res.json(updatedBatch);
        } else {
            res.status(404).json({ message: 'Batch not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
