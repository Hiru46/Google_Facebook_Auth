import React from 'react';
import './Home.css';
import { Link } from 'react-router-dom';

function Home() {
    return (
        <div className="home-container">
            <div className="home-hero">
                <div className="hero-content">
                    <h1 className="home-title">🛍️ Welcome to Online Product</h1>
                    <p className="home-subtitle">Your trusted online shopping destination</p>
                    <p className="home-description">Browse our extensive collection of quality products and enjoy secure shopping with our authentication system.</p>
                    <div className="home-buttons">
                        <Link to="/login" className="btn btn-primary btn-lg">🔐 Login</Link>
                        <Link to="/signup" className="btn btn-secondary btn-lg">✍️ Sign Up</Link>
                    </div>
                </div>
                <div className="hero-features">
                    <div className="feature-card">
                        <div className="feature-icon">🔒</div>
                        <h3>Secure Login</h3>
                        <p>OAuth2 & JWT authentication</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">🌐</div>
                        <h3>Google & Facebook</h3>
                        <p>Sign in with your social accounts</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">✨</div>
                        <h3>Premium Products</h3>
                        <p>Curated collection just for you</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Home;