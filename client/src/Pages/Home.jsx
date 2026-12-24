import React, { useContext } from 'react'
import { AuthContext } from '../contex/AuthContext'

function Home() {
    const { user } = useContext(AuthContext);
  return (
    <>
      <div className='flex justify-center items-center h-screen'>
        <h1>Welcome, {user?.name}!</h1>
      </div>
    </>
  )
}

export default Home