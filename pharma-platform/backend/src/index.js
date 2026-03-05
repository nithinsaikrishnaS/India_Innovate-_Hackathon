const app = require('./app');
const mongoose = require('mongoose');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/pharma-db';
const PORT = process.env.PORT || 5050;

const seedDemoData = require('./utils/dbSeeder');

mongoose.connect(MONGO_URI)
    .then(async () => {
        console.log('Connected to MongoDB');
        await seedDemoData();
        app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
    })
    .catch(err => {
        console.warn('Database connection error. Switching to DB-LESS DEMO MODE.');
        // Still start the server so the frontend can load mock data
        app.listen(PORT, () => console.log(`Server running in DEMO MODE on port ${PORT}`));
    });
