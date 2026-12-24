
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form';
import api from '../api/axios.js';

function Register() {
    const { register, handleSubmit } = useForm();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const onSubmit = (data) => {
        setLoading(true);
        api.post('/auth/register', data); // Assuming you have an API endpoint for registration
        navigate('/');
    };

    return (
        <>
            <div className='flex justify-center items-center h-screen'>
                <div className='w-1/3 bg-white p-4 rounded-lg'>
                    <h1 className='text-2xl font-bold mb-4'>Register</h1>

                    <form onSubmit={handleSubmit(onSubmit)}>
                        <input type="text" placeholder='Full Name' {...register('name',{required : 'Name is required'})} className='w-full p-2 mb-4 border border-gray-300 rounded-lg' />

                        <input type="email" placeholder='Email' {...register('email',{required : 'Email is required'})} className='w-full p-2 mb-4 border border-gray-300 rounded-lg' />

                        <input type="password" placeholder='Password' {...register('password',{required : 'Password is required'})} className='w-full p-2 mb-4 border border-gray-300 rounded-lg' />

                        <button type="submit" className='w-full bg-blue-500 text-white p-2 rounded-lg hover:bg-blue-600' disabled={loading}>
                            {loading ? 'Registering...' : 'Register'}
                        </button>

                        <Link to="/" className='block text-center mt-4 text-blue-500 hover:underline'>Already have an account? Login</Link>
                    </form>
                </div>
            </div>
        </>
    )
}

export default Register
