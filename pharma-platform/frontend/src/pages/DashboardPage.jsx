import React, { useState, useEffect } from 'react';
import { dashboardService, batchService } from '../services/apiService';
import SummaryCards from '../components/SummaryCards';
import TemperatureChart from '../components/TemperatureChart';
import AlertList from '../components/AlertList';
import DemoControls from '../components/DemoControls';
import SecurityPanel from '../components/SecurityPanel';
import SupplyChainFlow from '../components/SupplyChainFlow';
import './DashboardPage.css';

const DashboardPage = () => {
    const [summary, setSummary] = useState({});
    const [alerts, setAlerts] = useState([]);
    const [tempData, setTempData] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchData = React.useCallback(async () => {
        try {
            const [sumRes, alertRes] = await Promise.all([
                dashboardService.getSummary(),
                dashboardService.getAlerts()
            ]);

            setSummary(sumRes.data);
            setAlerts(sumRes.data.recentAlerts || alertRes.data.alerts.slice(0, 5));

            // Mocking chart data for visual polish
            setTempData([
                { time: '12:00', temp: 4.2, max: 8, min: 2 },
                { time: '13:00', temp: 5.1, max: 8, min: 2 },
                { time: '14:00', temp: 7.8, max: 8, min: 2 },
                { time: '15:00', temp: 4.5, max: 8, min: 2 },
                { time: '16:00', temp: 3.2, max: 8, min: 2 },
            ]);
        } catch (err) {
            console.error('Dashboard load failed', err);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchData();
        const interval = setInterval(fetchData, 20000); // Poll every 20s
        return () => clearInterval(interval);
    }, [fetchData]);

    if (loading) return <div className="dash-loader">Loading Real-time Supply Chain Data...</div>;

    return (
        <div className="dashboard-container">
            <header className="dash-header">
                <h1>Control Tower Dashboard</h1>
                <div className="user-badge">Role: Regulator</div>
            </header>

            <DemoControls onActionComplete={fetchData} />

            <SummaryCards summary={summary} />

            <SupplyChainFlow />

            <div className="dash-main-grid">
                <section className="left-col">
                    <TemperatureChart data={tempData} />
                    <div className="shipment-card">
                        <h3>Active Shipments</h3>
                        <table className="dash-table">
                            <thead>
                                <tr>
                                    <th>Batch Hash</th>
                                    <th>Destination</th>
                                    <th>Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {summary.recentTransfers?.map((ship, idx) => (
                                    <tr key={idx}>
                                        <td><code>{ship.batchHash.substring(0, 8)}...</code></td>
                                        <td>{ship.toUser?.name || 'Authorized Pharmacy'}</td>
                                        <td><span className="status-pill">{ship.status}</span></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                <section className="right-col">
                    <AlertList alerts={alerts} />
                    <SecurityPanel />
                </section>
            </div>
        </div>
    );
};

export default DashboardPage;
