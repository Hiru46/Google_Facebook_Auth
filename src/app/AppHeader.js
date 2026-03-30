import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import './AppHeader.css';

function AppHeader({ authenticated, onLogout }) {
    return (
        <header className="app-header">
            <div className="container">
                <div className="app-branding">
                    <Link to="/" className="app-title">🛍️ ONLINE PRODUCT</Link>
                </div>
                <div className="app-options">
                    <nav className="app-nav">
                        { authenticated ? (
                            <ul>
                                <li>
                                    <NavLink to="/profile" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>👤 PROFILE</NavLink>
                                </li>
                                <li>
                                    <button onClick={onLogout} className="logout-btn nav-link">🚪 LOGOUT</button>
                                </li>
                            </ul>
                        ): (
                            <ul>
                                <li>
                                    <NavLink to="/login" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>🔐 LOGIN</NavLink>        
                                </li>
                                <li>
                                    <NavLink to="/signup" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>✍️ SIGNUP</NavLink>        
                                </li>
                            </ul>
                        )}
                    </nav>
                </div>
            </div>
        </header>
    )
}

export default AppHeader;