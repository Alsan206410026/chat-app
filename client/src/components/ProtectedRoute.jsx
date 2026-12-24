import React, { useContext } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { AuthContext } from '../contex/AuthContext.jsx';

function ProtectedRoute() {
    const { user } = useContext(AuthContext);

    return user ? <Outlet /> : <Navigate to="/" replace />;
}

export default ProtectedRoute;