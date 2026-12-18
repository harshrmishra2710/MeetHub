import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'

const ProtectLayout = () => {
  return (
  <div className="flex h-screen flex-col overflow-y-auto bg-linear-to-b from-primary-50 via-canvas to-primary-200 bg-fixed font-sans text-ink">
      <Navbar/>
     <Outlet/>
     <Footer/>
    </div>
  )
}

export default ProtectLayout
