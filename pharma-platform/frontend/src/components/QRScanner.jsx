import React, { useState } from 'react';
import QrReader from 'react-qr-scanner';
import './QRScanner.css';

const QRScanner = ({ onScanSuccess }) => {
    const [error, setError] = useState(null);

    const handleScan = (data) => {
        if (data) {
            try {
                const payload = JSON.parse(data.text);
                onScanSuccess(payload);
            } catch (err) {
                console.error('Invalid QR format', err);
            }
        }
    };

    const handleError = (err) => {
        console.error(err);
        setError('Camera access denied or error occurred.');
    };

    const previewStyle = {
        height: 240,
        width: 320,
    };

    return (
        <div className="qr-scanner-container">
            <h3>Scan Medicine QR Code</h3>
            <div className="scanner-wrapper">
                <QrReader
                    delay={300}
                    style={previewStyle}
                    onError={handleError}
                    onScan={handleScan}
                    facingMode="rear"
                />
            </div>
            {error && <p className="error-text">{error}</p>}
            <p className="hint-text">Place the QR code within the frame to verify</p>
        </div>
    );
};

export default QRScanner;
