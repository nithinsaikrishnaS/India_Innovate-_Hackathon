import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import DashboardPage from './pages/DashboardPage';
import VerifyMedicinePage from './pages/VerifyMedicinePage';
import CreateBatchPage from './pages/CreateBatchPage';
import ShipmentsPage from './pages/ShipmentsPage';
import AlertsPage from './pages/AlertsPage';
import './App.css';

function App() {
    return (
        <Router>
            <div className="layout">
                <Sidebar />
                <main className="content">
                    <Routes>
                        <Route path="/" element={<DashboardPage />} />
                        <Route path="/verify" element={<VerifyMedicinePage />} />
                        <Route path="/create-batch" element={<CreateBatchPage />} />
                        <Route path="/shipments" element={<ShipmentsPage />} />
                        <Route path="/alerts" element={<AlertsPage />} />
                    </Routes>
                </main>
            </div>
        </Router>
    );
}

export default App;
