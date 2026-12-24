import React, { useContext } from 'react'
import { AuthContext } from '../contex/AuthContext'

function Home() {
    const { user } = useContext(AuthContext);
  return (
    <>
      <div className='flex flex-col justify-center items-center h-screen'>
        <h1>Welcome, {user?.name}!</h1>
        <h2>{user?.email}</h2>
        <h3>user Id: {user?._id}</h3>
      </div>
    </>
  )
}

export default Home