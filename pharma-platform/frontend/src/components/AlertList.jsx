import React from 'react';
import './AlertList.css';

const AlertList = ({ alerts }) => {
    return (
        <div className="alert-panel">
            <h3>Recent Security Alerts</h3>
            <div className="alert-list">
                {alerts.length === 0 ? <p className="empty-msg">No recent alerts</p> :
                    alerts.map((alert, index) => (
                        <div key={index} className={`alert-item ${alert.severity.toLowerCase()}`}>
                            <div className="alert-type">{alert.type.replace('_', ' ')}</div>
                            <div className="alert-details">
                                <strong>Batch:</strong> {alert.batchHash.substring(0, 10)}...<br />
                                <small>{new Date(alert.timestamp).toLocaleString()}</small>
                            </div>
                            <div className="alert-msg">{alert.message}</div>
                        </div>
                    ))
                }
            </div>
        </div>
    );
};

export default AlertList;
