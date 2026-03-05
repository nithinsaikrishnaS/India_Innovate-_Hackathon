import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './AlertsPage.css';

const AlertsPage = () => {
    const [alerts, setAlerts] = useState([]);

    useEffect(() => {
        const fetchAlerts = async () => {
            try {
                const response = await axios.get('http://localhost:5050/api/dashboard/summary');
                setAlerts(response.data.recentAlerts || []);
            } catch (err) {
                console.error(err);
            }
        };
        fetchAlerts();
    }, []);

    return (
        <div className="alerts-container">
            <h1>Critical Security Alerts</h1>
            <p>Real-time monitoring for cold-chain breaches and package tampering.</p>

            <div className="alerts-table-card">
                <table className="alerts-table">
                    <thead>
                        <tr>
                            <th>Type</th>
                            <th>Batch Hash</th>
                            <th>Severity</th>
                            <th>Timestamp</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {alerts.map((alert, idx) => (
                            <tr key={idx} className={alert.severity.toLowerCase()}>
                                <td><span className="type-tag">{alert.type}</span></td>
                                <td><code>{alert.batchHash.substring(0, 12)}...</code></td>
                                <td><span className={`severity-tag ${alert.severity.toLowerCase()}`}>{alert.severity}</span></td>
                                <td>{new Date(alert.timestamp).toLocaleString()}</td>
                                <td><button className="view-btn">Investigate</button></td>
                            </tr>
                        ))}
                        {alerts.length === 0 && (
                            <tr>
                                <td colSpan="5" style={{ textAlign: 'center', padding: '2rem', color: '#94a3b8' }}>
                                    No critical alerts detected in the last 24 hours.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AlertsPage;
