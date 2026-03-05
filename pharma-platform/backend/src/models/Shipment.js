const mongoose = require('mongoose');

const shipmentSchema = new mongoose.Schema({
    batchHash: { type: String, required: true },
    fromOwner: { type: String, required: true }, // Wallet address
    toOwner: { type: String, required: true },   // Wallet address
    location: { type: String, required: true },
    status: { type: String, required: true },    // e.g., 'IN_DISTRIBUTION'
    timestamp: { type: Date, default: Date.now },
    shipmentId: { type: String, unique: true }   // Custom or UUID
}, { timestamps: true });

module.exports = mongoose.model('Shipment', shipmentSchema);
