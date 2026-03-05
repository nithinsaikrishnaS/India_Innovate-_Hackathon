import React, { useState } from 'react';
import axios from 'axios';
import { QrReader } from 'react-qr-reader';
import './PatientVerify.css';

const PatientVerify = () => {
    const [data, setData] = useState(null);
    const [error, setError] = useState(null);
    const [scanning, setScanning] = useState(false);

    const handleScan = async (result) => {
        if (result) {
            setScanning(false);
            try {
                const response = await axios.get(`/api/batch/${result.text}`);
                setData(response.data);
            } catch (err) {
                setError('Batch not found or invalid QR code.');
            }
        }
    };

    return (
        <div className="verify-container">
            <h2>Patient Trust Center</h2>
            <p>Scan the QR code on your medicine packaging to verify its authenticity.</p>

            {!scanning && !data && (
                <button className="scan-btn" onClick={() => setScanning(true)}>Start Scanner</button>
            )}

            {scanning && (
                <div className="scanner-wrapper">
                    <QrReader
                        onResult={handleScan}
                        constraints={{ facingMode: 'environment' }}
                        style={{ width: '100%' }}
                    />
                    <button className="cancel-btn" onClick={() => setScanning(false)}>Cancel</button>
                </div>
            )}

            {data && (
                <div className="batch-details-card">
                    <div className={`seal ${data.onChainAlert ? 'invalid' : 'verified'}`}>
                        {data.onChainAlert ? '⚠️ ALERT: COLD CHAIN BREACH' : '✅ VERIFIED AUTHENTIC'}
                    </div>
                    <h3>{data.medicineName}</h3>
                    <p><strong>Batch:</strong> {data.batchNumber}</p>
                    <p><strong>Manufacturer:</strong> {data.manufacturer.name}</p>
                    <p><strong>Expiry:</strong> {new Date(data.expiryDate).toLocaleDateString()}</p>
                    <hr />
                    <div className="audit-trail">
                        <h4>On-Chain Audit Trail</h4>
                        <div className="trail-item">
                            <span className="dot"></span>
                            <span>Manufactured - {new Date(data.createdAt).toLocaleString()}</span>
                        </div>
                        <div className="trail-item active">
                            <span className="dot"></span>
                            <span>Current Status: {data.status}</span>
                        </div>
                    </div>
                    <button className="reset-btn" onClick={() => setData(null)}>Scan Another</button>
                </div>
            )}

            {error && <p className="error">{error}</p>}
        </div>
    );
};

export default PatientVerify;
