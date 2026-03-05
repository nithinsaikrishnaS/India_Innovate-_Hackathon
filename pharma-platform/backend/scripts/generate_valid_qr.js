const mongoose = require('mongoose');
const DrugBatch = require('../src/models/DrugBatch');
const fs = require('fs');

mongoose.connect('mongodb://localhost:27017/pharma-db').then(async () => {
    try {
        // Try to get a pre-seeded batch
        const batch = await DrugBatch.findOne({ medicineName: 'Remdesivir' });
        if (batch && batch.qrCode) {
            const base64Data = batch.qrCode.replace(/^data:image\/png;base64,/, '');
            fs.writeFileSync('/Users/nithinsaikrishnas/.gemini/antigravity/brain/ae7208d8-36b3-4c69-aba7-e9072c867a46/valid_qr_code.png', base64Data, 'base64');
            console.log('Valid QR code generated successfully. Hash: ' + batch.batchHash);
        } else {
            console.log('No valid batch or QR code found.');
        }
    } catch (err) {
        console.error(err);
    } finally {
        await mongoose.disconnect();
        process.exit(0);
    }
});
