import React from 'react';
import { NavLink } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = () => {
    return (
        <aside className="sidebar">
            <div className="logo">
                <h2>PharmaChain</h2>
                <span>V1.0 MVP</span>
            </div>
            <nav className="nav-menu">
                <NavLink to="/" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
                    <span className="icon">📊</span> Dashboard
                </NavLink>
                <NavLink to="/create-batch" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
                    <span className="icon">➕</span> Create Batch
                </NavLink>
                <NavLink to="/shipments" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
                    <span className="icon">🚚</span> Shipments
                </NavLink>
                <NavLink to="/alerts" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
                    <span className="icon">⚠️</span> Alerts
                </NavLink>
                <NavLink to="/verify" className={({ isActive }) => isActive ? "nav-item active" : "nav-item"}>
                    <span className="icon">🔍</span> Verify Medicine
                </NavLink>
            </nav>
            <div className="sidebar-footer">
                <div className="status-dot"></div> Connected to Polygon
            </div>
        </aside>
    );
};

export default Sidebar;
