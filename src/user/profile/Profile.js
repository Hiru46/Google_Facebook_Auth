import React from 'react';
import './Profile.css';

function Profile({ currentUser }) {
    if (!currentUser) {
        return <div className="profile-container"><p>Loading profile...</p></div>;
    }

    return (
        <div className="profile-container">
            <div className="container">
                <div className="profile-card">
                    <div className="profile-header">
                        <div className="profile-avatar">
                            { 
                                currentUser.imageUrl ? (
                                    <img src={currentUser.imageUrl} alt={currentUser.userName} className="avatar-img"/>
                                ) : (
                                    <div className="text-avatar">
                                        <span>{currentUser.userName && currentUser.userName[0].toUpperCase()}</span>
                                    </div>
                                )
                            }
                        </div>
                        <div className="profile-name">
                            <h2>{currentUser.userName || 'User'}</h2>
                            <p className="profile-email">📧 {currentUser.email}</p>
                            <p className="profile-auth">🔐 Auth Provider: {currentUser.provider || 'Local'}</p>
                        </div>
                    </div>
                    <div className="profile-details">
                        <h3>Account Information</h3>
                        <div className="detail-grid">
                            <div className="detail-item">
                                <label>Username:</label>
                                <span>{currentUser.userName}</span>
                            </div>
                            <div className="detail-item">
                                <label>Email:</label>
                                <span>{currentUser.email}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>    
        </div>
    );
}

export default Profile;