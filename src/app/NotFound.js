import React from 'react';
import './NotFound.css';
import { Link } from 'react-router-dom';

function NotFound() {
    return (
        <div className="page-not-found">
            <div className="page-not-found-content">
                <span className="emoji">😕</span>
                <h1 className="title">404</h1>
                <div className="desc">Page Not Found</div>
                <div className="message">The page you're looking for doesn't exist or has been moved.</div>
                <Link to="/">
                    <button className="go-back-btn" type="button">← Go Back Home</button>
                </Link>
            </div>
        </div>
    );
}

export default NotFound;