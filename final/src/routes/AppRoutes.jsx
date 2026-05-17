import React from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "../pages/Home"
import Login from "../pages/Login"
import Users from "../pages/Users"
import Analytics from "../pages/Analytics"
import Settings from "../pages/Settings"
import Navbar from "../components/Navbar"
import Sidebar from "../components/Sidebar"
import Register from '../Pages/Register'

const AppRoutes = () => {
  return (
    <BrowserRouter>

      <div className="flex">

        <Sidebar />

        <div className="flex-1">

          <Navbar />

          <Routes>


            <Route path="/" element={<Home />} />

            <Route path="/login" element={<Login />} />

            <Route path="/users" element={<Users />} />

            <Route path="/analytics" element={<Analytics />} />

            <Route path="/settings" element={<Settings />} />

            <Route path = "/regiser" element ={<Register/>} />

          </Routes>

        </div>

      </div>

    </BrowserRouter>

  )
}
export default AppRoutes