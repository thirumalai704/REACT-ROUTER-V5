import React from 'react'
import { Link, Outlet } from 'react-router-dom'

const Contact = () => {
  return (
    <div>
      <h1>Contact</h1>
      <Link to='/contact/mobile'>Click to  view Mobile</Link>
      <Outlet/>
    </div>
  )
}

export default Contact