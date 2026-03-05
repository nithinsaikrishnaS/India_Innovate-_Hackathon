const axios = require('axios');

const API_URL = 'http://localhost:5000/api/iot/update-temperature';
const BATCH_HASH = '0xabc...'; // Replace with a real batch hash after creation

const simulateSensor = async () => {
    console.log('--- Starting IoT Simulation ---');

    setInterval(async () => {
        // Simulate minor fluctuations (2°C - 8°C) or random spikes
        const temperature = (Math.random() * (10 - 1) + 1).toFixed(1);
        const location = Math.random() > 0.5 ? 'Truck #042' : 'Warehouse #09';

        console.log(`[Sensor] Current Temp: ${temperature}°C at ${location}`);

        try {
            const response = await axios.post(API_URL, {
                batchHash: BATCH_HASH,
                temperature: parseFloat(temperature),
                deviceId: 'SENSOR-K9',
                location
            });

            if (response.data.alert) {
                console.warn('!!! [ALERT] Threshold Breach Logged On-Chain !!!');
            }
        } catch (err) {
            console.error('Simulation Error:', err.message);
        }
    }, 10000); // Every 10 seconds
};

simulateSensor();
