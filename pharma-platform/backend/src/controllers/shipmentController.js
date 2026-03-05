const Shipment = require('../models/Shipment');
const DrugBatch = require('../models/DrugBatch');
const User = require('../models/User');
const blockchainService = require('../services/blockchainService');

// @desc    Transfer ownership of a batch
// @route   POST /api/shipment/transfer
// @access  Private
exports.transferShipment = async (req, res) => {
    const { batchHash, newOwnerWallet, location } = req.body;

    try {
        const batch = await DrugBatch.findOne({ batchHash });
        if (!batch) return res.status(404).json({ success: false, message: 'Batch not found' });

        // 1. Blockchain Transfer
        const txHash = await blockchainService.transferBatch(batchHash, newOwnerWallet, 'In-Transit');

        // 2. Find recipient in DB
        const recipient = await User.findOne({ walletAddress: newOwnerWallet });
        if (!recipient) return res.status(404).json({ success: false, message: 'Recipient wallet not registered' });

        // 3. Record in MongoDB
        const shipment = await Shipment.create({
            batchId: batch._id,
            batchHash,
            fromUser: req.user._id,
            toUser: recipient._id,
            fromWallet: req.user.walletAddress,
            toWallet: newOwnerWallet,
            location,
            transactionHash: txHash,
            status: 'In-Transit'
        });

        // 4. Update Batch status and owner
        batch.currentOwnerWallet = newOwnerWallet;
        batch.status = 'In-Transit';
        await batch.save();

        res.status(201).json({ success: true, shipment });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
