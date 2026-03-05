import React from 'react';
import './SummaryCards.css';

const SummaryCards = ({ summary }) => {
    const cards = [
        { title: 'Total Batches', value: summary.totalBatches || 0, icon: '📦', color: '#2563eb' },
        { title: 'Active Shipments', value: summary.activeShipments || 0, icon: '🚚', color: '#7c3aed' },
        { title: 'Temperature Alerts', value: summary.temperatureAlerts || 0, icon: '🔥', color: '#dc2626' },
        { title: 'Flagged Batches', value: summary.flaggedBatches || 0, icon: '⚠️', color: '#ea580c' },
    ];

    return (
        <div className="summary-grid">
            {cards.map((card, index) => (
                <div key={index} className="summary-card" style={{ borderLeftColor: card.color }}>
                    <div className="card-icon">{card.icon}</div>
                    <div className="card-info">
                        <label>{card.title}</label>
                        <span>{card.value}</span>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default SummaryCards;
