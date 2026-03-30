import React from 'react';
import { Navigate, useSearchParams } from 'react-router-dom'

export const ACCESS_TOKEN = 'accessToken';

function OAuth2RedirectHandler() {
    const [searchParams] = useSearchParams();
    const token = searchParams.get('token');
    const error = searchParams.get('error');

    if(token) {
        localStorage.setItem(ACCESS_TOKEN, token);
        return <Navigate to="/profile" replace/>; 
    } else {
        return <Navigate to="/login" replace/>; 
    }
}

export default OAuth2RedirectHandler;