import React, { useState } from 'react';
import axios from 'axios';
import QRScanner from '../components/QRScanner';
import './VerifyMedicinePage.css';

const VerifyMedicinePage = () => {
    const [verificationResult, setVerificationResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleScanSuccess = async (payload) => {
        setLoading(true);
        setError(null);
        try {
            const response = await axios.post('http://localhost:5050/api/patient/verify', payload);
            setVerificationResult(response.data);
        } catch (err) {
            setError(err.response?.data?.message || 'Verification failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="verify-page">
            <header className="verify-header">
                <h1>PharmaTrust Verification</h1>
                <p>Ensure your medicine is authentic and safe for consumption.</p>
            </header>

            {!verificationResult && !loading && (
                <QRScanner onScanSuccess={handleScanSuccess} />
            )}

            {loading && <div className="loader">Verifying on Blockchain...</div>}

            {error && (
                <div className="result-card error">
                    <h2>⚠️ POSSIBLE COUNTERFEIT MEDICINE</h2>
                    <p>{error}</p>
                    <p className="security-note">This batch hash was not found on the immutable blockchain ledger or has an invalid signature.</p>
                    <button onClick={() => setError(null)}>Scan Another</button>
                </div>
            )}

            {verificationResult && (
                <div className={`result-card ${verificationResult.isAuthentic ? 'success' : 'warning'}`}>
                    <div className="status-badge">
                        {verificationResult.isAuthentic ? '✅ AUTHENTIC' : '❌ UNSAFE'}
                    </div>

                    <h2>{verificationResult.productDetails.name}</h2>

                    {new Date(verificationResult.productDetails.expiryDate) < new Date() && (
                        <div className="expiry-alert">⚠️ WARNING: THIS MEDICINE HAS EXPIRED</div>
                    )}

                    <div className="details-grid">
                        <div className="detail-item">
                            <label>Batch Number</label>
                            <span>{verificationResult.productDetails.batchNumber}</span>
                        </div>
                        <div className="detail-item">
                            <label>Manufacturer</label>
                            <span>{verificationResult.productDetails.manufacturer}</span>
                        </div>
                        <div className="detail-item">
                            <label>Expiry Date</label>
                            <span className={new Date(verificationResult.productDetails.expiryDate) < new Date() ? 'expired' : ''}>
                                {new Date(verificationResult.productDetails.expiryDate).toLocaleDateString()}
                            </span>
                        </div>
                    </div>

                    <div className="blockchain-proof">
                        <h4>⛓️ Blockchain Verification Proof</h4>
                        <p><strong>Hash:</strong> <code>{verificationResult.blockchainEvidence.hash}</code></p>
                        <p><strong>Network:</strong> Polygon Proof-of-Stake</p>
                        <p><strong>Status:</strong> Ledger Verified</p>
                    </div>

                    <h3>Supply Chain Provenance</h3>
                    <div className="timeline">
                        {verificationResult.journey.map((step, index) => (
                            <div key={index} className="timeline-step">
                                <div className="step-dot"></div>
                                <div className="step-content">
                                    <h4>{step.stage}</h4>
                                    <p>{step.location} • {step.actor}</p>
                                    <small>{new Date(step.timestamp).toLocaleString()}</small>
                                </div>
                            </div>
                        ))}
                    </div>

                    <button className="reset-btn" onClick={() => setVerificationResult(null)}>Scan Another Product</button>
                </div>
            )}
        </div>
    );
};

export default VerifyMedicinePage;
