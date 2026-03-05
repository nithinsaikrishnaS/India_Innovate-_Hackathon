import React, { useState } from 'react';
import axios from 'axios';
import './CreateBatchPage.css';

const CreateBatchPage = () => {
    const [formData, setFormData] = useState({
        medicineName: '',
        batchNumber: '',
        expiryDate: ''
    });
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            // For demo, we can call either the real batch create or the demo generator
            const response = await axios.post('http://localhost:5050/api/batch/create', formData);
            setResult(response.data.batch);
        } catch (err) {
            alert('Batch creation failed: ' + (err.response?.data?.message || err.message));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="create-batch-container">
            <h1>Mint New Medicine Batch</h1>
            <p>Securely record a new pharmaceutical batch on the blockchain.</p>

            <div className="create-grid">
                <form className="batch-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Medicine Name</label>
                        <input
                            type="text"
                            placeholder="e.g. Remdesivir"
                            value={formData.medicineName}
                            onChange={(e) => setFormData({ ...formData, medicineName: e.target.value })}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Batch Number</label>
                        <input
                            type="text"
                            placeholder="e.g. B-9942"
                            value={formData.batchNumber}
                            onChange={(e) => setFormData({ ...formData, batchNumber: e.target.value })}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Expiry Date</label>
                        <input
                            type="date"
                            value={formData.expiryDate}
                            onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
                            required
                        />
                    </div>
                    <button type="submit" className="submit-btn" disabled={loading}>
                        {loading ? 'Minting on Blockchain...' : 'Create Batch & Sign QR'}
                    </button>
                </form>

                {result && (
                    <div className="qr-result-card">
                        <h3>✅ Batch Successfully Minted</h3>
                        <div className="qr-box">
                            <img src={result.qrCode} alt="Batch QR" />
                        </div>
                        <div className="batch-info">
                            <p><strong>Hash:</strong> <code>{result.batchHash.substring(0, 16)}...</code></p>
                            <p><strong>Status:</strong> Ledger Verified</p>
                        </div>
                        <button className="print-btn" onClick={() => window.print()}>Print QR Label</button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CreateBatchPage;
