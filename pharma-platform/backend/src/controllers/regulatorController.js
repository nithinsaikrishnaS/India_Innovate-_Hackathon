const DrugBatch = require('../models/DrugBatch');
const Shipment = require('../models/Shipment');
const Alert = require('../models/Alert');
const TemperatureLog = require('../models/TemperatureLog');

// @desc    Regulator Audit View
// @route   GET /api/regulator/batch-history/:batchHash
// @access  Private/Regulator
exports.getRegulatorBatchHistory = async (req, res) => {
    const { batchHash } = req.params;

    try {
        const batch = await DrugBatch.findOne({ batchHash }).populate('manufacturer', 'name');
        if (!batch) return res.status(404).json({ success: false, message: 'Batch not found' });

        const shipments = await Shipment.find({ batchHash }).sort({ timestamp: 1 });
        const alerts = await Alert.find({ batchHash });
        const logs = await TemperatureLog.find({ batchHash }).limit(50);

        res.json({
            batchMetadata: batch,
            ownershipHistory: shipments,
            complianceAlerts: alerts,
            temperatureLogs: logs
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
