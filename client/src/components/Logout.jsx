import React, { useContext } from 'react';
import { AuthContext } from '../contex/AuthContext.jsx';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios.js';
import socket from '../socket/socket.js';

function Logout() {
    const { setUser } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await api.post("/auth/logout");

            socket.disconnect();

            setUser(null);
            navigate('/');
        } catch (error) {
            console.log("Logout failed:", error);
        }
    };

    return (
        <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
        >
            Logout
        </button>
    );
}

export default Logout;