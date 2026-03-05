const mongoose = require('mongoose');

const temperatureLogSchema = new mongoose.Schema({
    batchHash: { type: String, required: true },
    temperature: { type: Number, required: true },
    deviceId: { type: String, required: true },
    location: { type: String, required: true },
    timestamp: { type: Date, default: Date.now },
    isBreach: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('TemperatureLog', temperatureLogSchema);
