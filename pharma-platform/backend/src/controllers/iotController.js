const TemperatureLog = require('../models/TemperatureLog');
const Alert = require('../models/Alert');
const DrugBatch = require('../models/DrugBatch');
const blockchainService = require('../services/blockchainService');

const MIN_TEMP = 2.0;
const MAX_TEMP = 8.0;

// @desc    Update temperature from IoT sensor
// @route   POST /api/iot/update-temperature
// @access  Private (IoT API Key)
exports.updateTemperature = async (req, res) => {
    const { batchHash, temperature, deviceId, location } = req.body;

    try {
        const batch = await DrugBatch.findOne({ batchHash });
        if (!batch) return res.status(404).json({ success: false, message: 'Batch not found' });

        const isBreach = temperature < MIN_TEMP || temperature > MAX_TEMP;

        // 1. Save Log
        const log = await TemperatureLog.create({
            batchHash,
            temperature,
            deviceId,
            location,
            isBreach
        });

        // 2. Alert Engine
        if (isBreach) {
            // Create MongoDB Alert
            const alert = await Alert.create({
                batchHash,
                type: 'TEMPERATURE_BREACH',
                severity: 'CRITICAL',
                message: `Temperature Breach: ${temperature}°C is outside [${MIN_TEMP}, ${MAX_TEMP}] range at ${location}.`
            });

            // Update Batch Status
            batch.status = 'FLAGGED';
            batch.onChainAlert = true;
            await batch.save();

            // On-Chain Event
            try {
                await blockchainService.recordTemperatureAlert(batchHash);
            } catch (err) {
                console.error("Failed to log on-chain alert:", err.message);
            }

            return res.status(201).json({ success: true, alert, log });
        }

        res.status(200).json({ success: true, log });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get all alerts
// @route   GET /api/iot/alerts
// @access  Private
exports.getAllAlerts = async (req, res) => {
    try {
        const alerts = await Alert.find().sort({ timestamp: -1 });
        res.json({ success: true, alerts });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get alerts for a specific batch
// @route   GET /api/iot/batch/:batchHash/alerts
// @access  Private
exports.getBatchAlerts = async (req, res) => {
    try {
        const alerts = await Alert.find({ batchHash: req.params.batchHash }).sort({ timestamp: -1 });
        res.json({ success: true, alerts });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
