import React, { useState, useEffect } from 'react';
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell, Legend
} from 'recharts';
import './Dashboard.css';

const Dashboard = () => {
    const [stats, setStats] = useState({
        totalBatches: 124,
        activeShipments: 45,
        criticalAlerts: 3,
        verifiedCount: 890
    });

    const tempData = [
        { time: '00:00', temp: 4.2 },
        { time: '04:00', temp: 4.5 },
        { time: '08:00', temp: 7.8 }, // Spike
        { time: '12:00', temp: 5.1 },
        { time: '16:00', temp: 4.8 },
        { time: '20:00', temp: 4.3 },
    ];

    const statusData = [
        { name: 'Manufactured', value: 30 },
        { name: 'In-Transit', value: 45 },
        { name: 'Delivered', value: 25 },
    ];

    const COLORS = ['#0088FE', '#00C49F', '#FFBB28'];

    return (
        <div className="dashboard-container">
            <header className="dashboard-header">
                <h1>PharmaChain Transparency Dashboard</h1>
                <div className="user-info">Role: <span className="badge">SUPER_ADMIN</span></div>
            </header>

            <section className="stats-grid">
                <div className="stat-card">
                    <h3>Total Batches</h3>
                    <p className="stat-value">{stats.totalBatches}</p>
                </div>
                <div className="stat-card">
                    <h3>Active Shipments</h3>
                    <p className="stat-value">{stats.activeShipments}</p>
                </div>
                <div className="stat-card alert">
                    <h3>Critical Alerts</h3>
                    <p className="stat-value">{stats.criticalAlerts}</p>
                </div>
                <div className="stat-card">
                    <h3>Patient Verifications</h3>
                    <p className="stat-value">{stats.verifiedCount}</p>
                </div>
            </section>

            <div className="charts-container">
                <div className="chart-box">
                    <h3>Cold Chain Temperature Monitoring</h3>
                    <div className="chart-wrapper">
                        <ResponsiveContainer width="100%" height={300}>
                            <LineChart data={tempData}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="time" />
                                <YAxis />
                                <Tooltip />
                                <Line type="monotone" dataKey="temp" stroke="#8884d8" strokeWidth={2} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="chart-box">
                    <h3>Batch Status Distribution</h3>
                    <div className="chart-wrapper">
                        <ResponsiveContainer width="100%" height={300}>
                            <PieChart>
                                <Pie
                                    data={statusData}
                                    cx="50%"
                                    cy="50%"
                                    outerRadius={80}
                                    fill="#8884d8"
                                    dataKey="value"
                                    label
                                >
                                    {statusData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            <section className="recent-activity">
                <h3>Live Activity Stream (Blockchain Events)</h3>
                <ul className="activity-list">
                    <li className="activity-item">
                        <span className="timestamp">2 mins ago</span>
                        <span className="message">Batch #BA-902 Transfer to Mumbai-Dist-01</span>
                        <span className="status verified">VERIFIED</span>
                    </li>
                    <li className="activity-item warning">
                        <span className="timestamp">15 mins ago</span>
                        <span className="message">ALERT: Temperature Breach (9.2°C) - Batch #BA-441</span>
                        <span className="status on-chain">ON-CHAIN</span>
                    </li>
                </ul>
            </section>
        </div>
    );
};

export default Dashboard;
