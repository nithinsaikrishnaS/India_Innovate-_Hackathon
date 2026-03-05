import React, { useState } from 'react';
import axios from 'axios';
import './DemoControls.css';

const DemoControls = ({ onActionComplete }) => {
    const [loading, setLoading] = useState(false);

    const triggerAction = async (endpoint, label) => {
        setLoading(true);
        try {
            await axios.post(`http://localhost:5050/api/demo/${endpoint}`);
            alert(`${label} successful!`);
            if (onActionComplete) onActionComplete();
        } catch (err) {
            alert('Action failed: ' + err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="demo-controls-card">
            <h3>🚀 Demo Command Center</h3>
            <p>Instant actions for live pitch performance.</p>

            <div className="button-group">
                <button onClick={() => triggerAction('generate-batch', 'Batch Generation')} disabled={loading}>
                    Generate New Batch
                </button>
                <button onClick={() => triggerAction('trigger-breach', 'Temp Breach')} disabled={loading}>
                    Trigger Temp Breach
                </button>
                <button className="danger" onClick={() => triggerAction('reset', 'Data Reset')} disabled={loading}>
                    Reset Demo Data
                </button>
            </div>
        </div>
    );
};

export default DemoControls;
