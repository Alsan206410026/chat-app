import React, { useContext } from 'react';
import { AuthContext } from '../contex/AuthContext.jsx';
import { useNavigate } from 'react-router-dom';

function Logout() {
    const { setUser } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        setUser(null);
        navigate('/');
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

