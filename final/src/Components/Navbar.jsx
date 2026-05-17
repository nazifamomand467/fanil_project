import React from 'react'
import { Moon } from "lucide-react"

const Navbar = () => {
  return (
    <div className="w-10px h-20 bg-slate-900 flex items-center justify-between px-8 shadow-lg">

      <h1 className="text-2xl font-bold text-cyan-400">
        AI Dashboard
      </h1>

      <button className="bg-slate-800 p-2 rounded-lg">
        <Moon />
      </button>

    </div>

  )
}
export default Navbar