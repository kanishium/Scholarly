import React from 'react'
import Sidebar from '../components/Admin/Sidebar'
import { Outlet } from 'react-router-dom'

const AdminDashboard = () => {
  return (
    <div>
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <p>Welcome to admin dashboard</p>
    </div>
  )
}

export default AdminDashboard