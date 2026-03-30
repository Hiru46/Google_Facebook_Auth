import React from 'react';

export default function LoadingIndicator(props) {
    return (
        <div className="loading-indicator">
            <div className="spinner"></div>
            <p style={{marginTop: '15px', fontSize: '1rem', color: '#667eea', fontWeight: '500'}}>Loading...</p>
        </div>
    );
}