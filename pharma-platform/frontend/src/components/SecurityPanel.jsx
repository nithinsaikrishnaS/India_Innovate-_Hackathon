import React from 'react';
import './SecurityPanel.css';

const SecurityPanel = () => {
    const features = [
        { label: 'Blockchain Proof-of-Origin', status: 'Active' },
        { label: 'Digital QR Signatures (HMAC)', status: 'Active' },
        { label: 'IoT Cold-Chain Watchdog', status: 'Monitoring' },
        { label: 'Role-Based Access (RBAC)', status: 'Enforced' },
        { label: 'Immutable Audit Trail', status: 'Enabled' },
    ];

    return (
        <div className="security-panel">
            <h3>🛡️ Security & Trust Assurance</h3>
            <ul className="security-list">
                {features.map((f, i) => (
                    <li key={i}>
                        <span className="check">✔</span> {f.label}
                        <span className="status-tag">{f.status}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default SecurityPanel;
