import React from 'react'
import { Outlet } from 'react-router'
import Navbar from './navbar/Navbar'
import Theme from './theme/Theme'

const AppLayout = () => {
  return (
    <>
    <Navbar />
    <Outlet />
    <Theme />   
    </>
  )
}

export default AppLayout
