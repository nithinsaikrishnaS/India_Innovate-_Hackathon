import React from 'react';
import './SupplyChainFlow.css';

const SupplyChainFlow = () => {
    const steps = [
        { label: 'Manufacturer', icon: '🏭', status: 'Approved' },
        { label: 'Distributor', icon: '🚚', status: 'In-Transit' },
        { label: 'Pharmacy', icon: '🏥', status: 'Stocked' },
        { label: 'Patient', icon: '👤', status: 'Verified' },
    ];

    return (
        <div className="flow-container">
            <h3>🌍 Global Supply Chain Flow</h3>
            <div className="flow-steps">
                {steps.map((step, index) => (
                    <React.Fragment key={index}>
                        <div className="flow-step">
                            <div className="step-icon">{step.icon}</div>
                            <div className="step-label">{step.label}</div>
                            <div className="step-status">{step.status}</div>
                        </div>
                        {index < steps.length - 1 && <div className="flow-arrow">➜</div>}
                    </React.Fragment>
                ))}
            </div>
        </div>
    );
};

export default SupplyChainFlow;
