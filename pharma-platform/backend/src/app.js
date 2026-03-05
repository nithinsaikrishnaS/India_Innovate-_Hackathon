const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

const app = express();

// Security Middleware
app.use(helmet());
app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());

// Rate Limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100 // limit each IP to 100 requests per windowMs
});
app.use('/api/', limiter);

// Root route
app.get('/', (req, res) => {
    res.send('Pharma Transparency Platform API is running...');
});

// Import routes
const authRoutes = require('./routes/authRoutes');
const batchRoutes = require('./routes/batchRoutes');
const adminRoutes = require('./routes/adminRoutes');
const shipmentRoutes = require('./routes/shipmentRoutes');
const patientRoutes = require('./routes/patientRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');
const regulatorRoutes = require('./routes/regulatorRoutes');
const iotRoutes = require('./routes/iotRoutes');
const demoRoutes = require('./routes/demoRoutes');

app.use('/api/auth', authRoutes);
app.use('/api/batch', batchRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/shipment', shipmentRoutes);
app.use('/api/patient', patientRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/regulator', regulatorRoutes);
app.use('/api/iot', iotRoutes);
app.use('/api/demo', demoRoutes);

const PORT = process.env.PORT || 5000;

module.exports = app;
