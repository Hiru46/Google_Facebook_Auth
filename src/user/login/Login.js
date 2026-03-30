import React, { useState, useEffect } from 'react';
import './Login.css';
import { login } from '../../service/OnlineService';
import { Link, Navigate, useNavigate } from 'react-router-dom'
import fbLogo from '../../img/fb-logo.png';
import googleLogo from '../../img/google-logo.png';
import Alert from 'react-s-alert';

export const API_BASE_URL = 'http://localhost:8080';
export const OAUTH2_REDIRECT_URI = 'http://localhost:3000/oauth2/redirect';
export const GOOGLE_AUTH_URL = API_BASE_URL + '/oauth2/authorize/google?redirect_uri=' + OAUTH2_REDIRECT_URI;
export const FACEBOOK_AUTH_URL = API_BASE_URL + '/oauth2/authorize/facebook?redirect_uri=' + OAUTH2_REDIRECT_URI;
export const ACCESS_TOKEN = 'accessToken';


function Login({ authenticated }) {
    if(authenticated) {
        return <Navigate to="/" replace />;            
    }

    return (
        <div className="login-container">
            <div className="login-content">
                <h1 className="login-title">Login to Online Product</h1>
                <SocialLogin />
                <div className="or-separator">
                    <span className="or-text">OR</span>
                </div>
                <LoginForm />
                <span className="signup-link">New user? <Link to="/signup">Sign up!</Link></span>
            </div>
        </div>
    );
}

//Social Login Form
function SocialLogin() {
    return (
        <div className="social-login">
            <a className="btn btn-block social-btn google" href={GOOGLE_AUTH_URL}>
                <img src={googleLogo} alt="Google" /> Log in with Google</a>
            <a className="btn btn-block social-btn facebook" href={FACEBOOK_AUTH_URL}>
                <img src={fbLogo} alt="Facebook" /> Log in with Facebook</a>
        </div>
    );
}

//Local LoginForm
function LoginForm() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleSubmit = (event) => {
        event.preventDefault();
        
        const loginRequest = {
            email: email,
            password: password
        };

        login(loginRequest)
        .then(response => {
            localStorage.setItem(ACCESS_TOKEN, response.accessToken);
            Alert.success("You're successfully logged in!");
            navigate("/");
        }).catch(error => {
            Alert.error((error && error.message) || 'Oops! Something went wrong. Please try again!');
        });
    }
    
    return (
        <form onSubmit={handleSubmit}>
            <div className="form-item">
                <input type="email" name="email" 
                    className="form-control" placeholder="Email"
                    value={email} onChange={(e) => setEmail(e.target.value)} required/>
            </div>
            <div className="form-item">
                <input type="password" name="password" 
                    className="form-control" placeholder="Password"
                    value={password} onChange={(e) => setPassword(e.target.value)} required/>
            </div>
            <div className="form-item">
                <button type="submit" className="btn btn-block btn-primary">Login</button>
            </div>
        </form>                    
    );
}

export default Login;
