import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './ShipmentsPage.css';

const ShipmentsPage = () => {
    const [batches, setBatches] = useState([]);
    const [selectedBatch, setSelectedBatch] = useState('');
    const [targetWallet, setTargetWallet] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        // Fetch batches available for transfer
        const fetchBatches = async () => {
            try {
                const response = await axios.get('http://localhost:5050/api/dashboard/summary');
                // For demo, we'll just show all from summary or mock some
                setBatches(response.data.recentTransfers || []);
            } catch (err) {
                console.error(err);
            }
        };
        fetchBatches();
    }, []);

    const handleTransfer = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await axios.post('http://localhost:5050/api/shipment/transfer', {
                batchHash: selectedBatch,
                toUserWallet: targetWallet
            });
            alert('Ownership Transfer Synchronized on Blockchain!');
        } catch (err) {
            alert('Transfer failed: ' + err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="shipments-container">
            <h1>Shipment & Ownership Management</h1>
            <p>Coordinate logistics and update blockchain ownership records.</p>

            <div className="transfer-card">
                <h3>Initiate Batch Transfer</h3>
                <form onSubmit={handleTransfer}>
                    <div className="form-group">
                        <label>Select Batch</label>
                        <select value={selectedBatch} onChange={(e) => setSelectedBatch(e.target.value)} required>
                            <option value="">-- Select a Batch --</option>
                            {batches.map((b, i) => (
                                <option key={i} value={b.batchHash}>{b.batchHash.substring(0, 12)}... (Stored In-transit)</option>
                            ))}
                            <option value="0xabc123">Demo Batch: B-102 (Amoxicillin)</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Destination Entity Wallet</label>
                        <input
                            type="text"
                            placeholder="0x..."
                            value={targetWallet}
                            onChange={(e) => setTargetWallet(e.target.value)}
                            required
                        />
                    </div>
                    <button type="submit" className="transfer-btn" disabled={loading}>
                        {loading ? 'Updating Blockchain...' : 'Authorize Supply Chain Movement'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ShipmentsPage;
