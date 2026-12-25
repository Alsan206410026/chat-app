
import React, { createContext, useState, useEffect } from 'react';
import api from '../api/axios.js';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const checkAuth = async () => {
            try {
                const response = await api.get('/auth/getUser');
                setUser(response.data.user);

            } catch (error) {

                if (error.response?.status === 401) {
                    setUser(null);
                } else {
                    console.error("Authentication check failed:", error);
                }

            } finally {
                setLoading(false);
            }
        };

        checkAuth();

    }, []);

    return (
        <AuthContext.Provider value={{ user, setUser, loading }}>
            {children}
        </AuthContext.Provider>
    );
};
