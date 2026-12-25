
import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { AuthContext } from '../contex/AuthContext.jsx';
import api from '../api/axios.js';
import socket from '../socket/socket.js';

function Login() {
    const { setUser } = useContext(AuthContext);
    const { register, handleSubmit } = useForm();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const onSubmit = async (data) => {
        setLoading(true);

        try {
            const response = await api.post('/auth/login', data);

            setUser(response.data.user);

            // Connect to socket
            if (!socket.connected) {
                socket.connect();
            }

            navigate('/dashboard');

        } catch (error) {
            alert(error.response?.data?.message || "Incorrect email or password");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <div className='flex justify-center items-center h-screen'>
                <div className='w-1/3 bg-white p-4 rounded-lg'>
                    <h1 className='text-2xl font-bold mb-4'>Login</h1>

                    <form onSubmit={handleSubmit(onSubmit)}>
                        <input
                            type="email"
                            placeholder='email'
                            {...register('email', { required: 'Email is required' })}
                            className='w-full p-2 mb-4 border border-gray-300 rounded-lg'
                        />

                        <input
                            type="password"
                            placeholder='Password'
                            {...register('password', { required: 'Password is required' })}
                            className='w-full p-2 mb-4 border border-gray-300 rounded-lg'
                        />

                        <button
                            type="submit"
                            className='w-full bg-blue-500 text-white p-2 rounded-lg hover:bg-blue-600'
                            disabled={loading}
                        >
                            {loading ? 'Logging in...' : 'Login'}
                        </button>

                        <div>
                            <Link to="/register" className='block text-center mt-4 text-blue-500 hover:underline'>
                                Don't have an account? Register
                            </Link>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}

export default Login;
