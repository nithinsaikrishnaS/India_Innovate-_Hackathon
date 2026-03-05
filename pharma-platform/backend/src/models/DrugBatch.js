const mongoose = require('mongoose');

const drugBatchSchema = new mongoose.Schema({
    batchNumber: { type: String, required: true, unique: true },
    medicineName: { type: String, required: true },
    manufacturer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    manufactureDate: { type: Date, default: Date.now },
    expiryDate: { type: Date, required: true },
    composition: { type: String },
    batchHash: { type: String, required: true, unique: true },
    currentOwnerWallet: { type: String, required: true },
    currentLocation: { type: String, default: 'Manufacturer Facility' },
    status: {
        type: String,
        enum: ['CREATED', 'IN_DISTRIBUTION', 'AT_PHARMACY', 'SOLD', 'FLAGGED'],
        default: 'CREATED'
    },
    qrCode: { type: String }, // URL or Data URI
    onChainAlert: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model('DrugBatch', drugBatchSchema);
