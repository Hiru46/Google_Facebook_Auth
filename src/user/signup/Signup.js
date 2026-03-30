import React, { useState } from 'react';
import './Signup.css';
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { signup } from '../../service/OnlineService';
import fbLogo from '../../img/fb-logo.png';
import googleLogo from '../../img/google-logo.png';
import Alert from 'react-s-alert';

export const API_BASE_URL = 'http://localhost:8080';
export const OAUTH2_REDIRECT_URI = 'http://localhost:3000/oauth2/redirect';
export const GOOGLE_AUTH_URL = API_BASE_URL + '/oauth2/authorize/google?redirect_uri=' + OAUTH2_REDIRECT_URI;
export const FACEBOOK_AUTH_URL = API_BASE_URL + '/oauth2/authorize/facebook?redirect_uri=' + OAUTH2_REDIRECT_URI;


function Signup({ authenticated }) {
    if(authenticated) {
        return <Navigate to="/" replace />;            
    }

    return (
        <div className="signup-container">
            <div className="signup-content">
                <h1 className="signup-title">Signup with Online Product</h1>
                <SocialSignup />
                {/* OR Seperator between Social SignUp and Local SignUp Form */}
                <div className="or-separator">
                    <span className="or-text">OR</span>
                </div>
                <SignupForm />
                <span className="login-link">Already have an account? <Link to="/login">Login!</Link></span>
            </div>
        </div>
    );
}

//Social SignUp form 
function SocialSignup() {
    return (
        <div className="social-signup">
            <a className="btn btn-block social-btn google" href={GOOGLE_AUTH_URL}>
                <img src={googleLogo} alt="Google" /> Sign up with Google</a>
            <a className="btn btn-block social-btn facebook" href={FACEBOOK_AUTH_URL}>
                <img src={fbLogo} alt="Facebook" /> Sign up with Facebook</a>
        </div>
    );
}

//Local SignUp Form
function SignupForm() {
    const [userName, setUserName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleSubmit = (event) => {
        event.preventDefault();
        
        const signUpRequest = {
            userName: userName,
            email: email,
            password: password
        };

        signup(signUpRequest)
        .then(response => {
            Alert.success("You're successfully registered. Please login to continue!");
            navigate("/login");
        }).catch(error => {
            Alert.error((error && error.message) || 'Oops! Something went wrong. Please try again!');            
        });
    }

    return (
        <form onSubmit={handleSubmit}>
            <div className="form-item">
                <input type="text" name="userName" 
                    className="form-control" placeholder="Name"
                    value={userName} onChange={(e) => setUserName(e.target.value)} required/>
            </div>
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
                <button type="submit" className="btn btn-block btn-primary" >Sign Up</button>
            </div>
        </form>                    
    );
}

export default Signup