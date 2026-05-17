import React from 'react'
import { LayoutDashboard, Users, Settings, BarChart3 } from "lucide-react"
import { Link } from "react-router-dom"

const Sidebar = () => {
  return (
    <div className="hidden md:block w-250px h-screen bg-slate-950 p-5">

      <div className="mb-10">
        <h1 className="text-3xl font-bold text-cyan-400"> Dashboard </h1>
      </div>

      <div className="flex flex-col gap-5">

        <Link to = "/" className="flex items-center gap-3 hover:text-cyan-400" ><LayoutDashboard /><span>Overview</span> </Link>

        <Link to="/users"className="flex items-center gap-3 hover:text-cyan-400"><Users /><span>Users</span></Link>

        <Link to="/analytics" className="flex items-center gap-3 hover:text-cyan-400"><BarChart3 /><span>Analytics</span></Link>

        <Link to="/settings" className="flex items-center gap-3 hover:text-cyan-400"><Settings /><span>Settings</span></Link>
      </div>
    </div>
  )
}
export default Sidebar
