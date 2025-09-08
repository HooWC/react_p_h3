import { Outlet } from 'react-router-dom'
import React from 'react'

const Layout = () => {
    return (
        <div>
            <h1>Layout</h1>
            <Outlet />
        </div>
    )
}

export default Layout