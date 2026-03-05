const mongoose = require('mongoose');

const alertSchema = new mongoose.Schema({
    batchHash: { type: String, required: true },
    type: {
        type: String,
        enum: ['TEMPERATURE_BREACH', 'PACKAGE_TAMPER', 'ROUTE_DEVIATION'],
        required: true
    },
    severity: { type: String, enum: ['LOW', 'MEDIUM', 'CRITICAL'], default: 'CRITICAL' },
    message: { type: String, required: true },
    timestamp: { type: Date, default: Date.now },
    resolved: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Alert', alertSchema);
