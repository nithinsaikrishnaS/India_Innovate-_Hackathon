const DrugBatch = require('../models/DrugBatch');
const Shipment = require('../models/Shipment');
const Alert = require('../models/Alert');
const User = require('../models/User');
const blockchainService = require('../services/blockchainService');
const crypto = require('crypto');
const QRCode = require('qrcode');

// @desc    Generate a random demo batch
// @route   POST /api/demo/generate-batch
exports.generateBatch = async (req, res) => {
    try {
        const batchNumber = 'DEMO-' + Math.floor(1000 + Math.random() * 9000);
        const medicineName = ['Remdesivir', 'Paracetamol', 'Amoxicillin', 'Insulin'][Math.floor(Math.random() * 4)];

        const salt = crypto.randomBytes(16).toString('hex');
        const batchHash = `0x${crypto.createHash('sha256').update(`${batchNumber}-${salt}`).digest('hex')}`;

        // Sign for QR
        const signature = crypto.createHmac('sha256', process.env.JWT_SECRET || 'hackathon_secret_123')
            .update(batchHash).digest('hex');
        const qrCodeDataURL = await QRCode.toDataURL(JSON.stringify({ batchHash, signature }));

        const batch = new DrugBatch({
            batchNumber,
            medicineName,
            expiryDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000), // 1 year from now
            batchHash,
            status: 'CREATED',
            qrCode: qrCodeDataURL
        });

        await batch.save();
        await blockchainService.createBatch(batchHash, 'CREATED');

        res.json({ success: true, batch });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Trigger a temperature breach on the last batch
// @route   POST /api/demo/trigger-breach
exports.triggerBreach = async (req, res) => {
    try {
        const batch = await DrugBatch.findOne().sort({ createdAt: -1 });
        if (!batch) return res.status(404).json({ message: 'No batches found' });

        const alert = new Alert({
            type: 'TEMPERATURE_BREACH',
            batchHash: batch.batchHash,
            severity: 'CRITICAL',
            message: `Critial Temp Breach: 12.4°C detected in Container ${Math.floor(Math.random() * 100)}`,
            timestamp: new Date()
        });

        await alert.save();
        await blockchainService.recordTemperatureAlert(batch.batchHash);

        res.json({ success: true, alert });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Reset all demo data
// @route   POST /api/demo/reset
exports.resetData = async (req, res) => {
    try {
        await DrugBatch.deleteMany({});
        await Shipment.deleteMany({});
        await Alert.deleteMany({});
        res.json({ success: true, message: 'Demo data reset successful' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
