const User = require('../models/User');
const DrugBatch = require('../models/DrugBatch');
const Alert = require('../models/Alert');
const crypto = require('crypto');
const QRCode = require('qrcode');

const seedDemoData = async () => {
    try {
        const userCount = await User.countDocuments();
        if (userCount > 0) return; // Already seeded

        console.log('--- Seeding Demo Data ---');

        // 1. Create Demo Users
        const mfg = await User.create({
            name: 'Demo Manufacturer',
            email: 'mfg@demo.com',
            password: 'password123',
            role: 'MANUFACTURER',
            walletAddress: '0x71C7656EC7ab88b098defB751B7401B5f6d8976F',
            status: 'Approved'
        });

        const dist = await User.create({
            name: 'Rapid Logistics',
            email: 'dist@demo.com',
            password: 'password123',
            role: 'DISTRIBUTOR',
            walletAddress: '0x3C44CdDdB6a900fa2b585dd299e03d12FA4293BC',
            status: 'Approved'
        });

        // 2. Create Demo Batches
        const batches = [
            { num: 'B-101', name: 'Remdesivir' },
            { num: 'B-102', name: 'Amoxicillin' },
            { num: 'B-103', name: 'Insulin Glargine' }
        ];

        for (const b of batches) {
            const batchHash = `0x${crypto.randomBytes(32).toString('hex')}`;
            const signature = crypto.createHmac('sha256', process.env.JWT_SECRET || 'hackathon_secret_123')
                .update(batchHash).digest('hex');
            const qrCode = await QRCode.toDataURL(JSON.stringify({ batchHash, signature }));

            await DrugBatch.create({
                batchNumber: b.num,
                medicineName: b.name,
                expiryDate: new Date(Date.now() + 180 * 24 * 60 * 60 * 1000),
                batchHash,
                manufacturer: mfg._id,
                currentOwnerWallet: mfg.walletAddress,
                status: 'CREATED',
                qrCode
            });

            // 3. Add a Demo Alert for one batch
            if (b.num === 'B-101') {
                await Alert.create({
                    type: 'TEMPERATURE_BREACH',
                    batchHash,
                    severity: 'CRITICAL',
                    message: 'Temp spike to 10.2°C detected in Mumbai Transit',
                    timestamp: new Date()
                });
            }
        }

        console.log('--- Demo Data Seeded Successfully ---');
    } catch (error) {
        console.error('Error seeding data:', error);
    }
};

module.exports = seedDemoData;
