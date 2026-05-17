import React from 'react'

const Home = () => {
  return (
    <div className="p-8">

      <h1 className="text-4xl font-bold mb-8">
        Dashboard Overview
      </h1>

      <div className="grid grid-cols-3 gap-5">

        <div className="bg-slate-800 p-6 rounded-2xl">
          <h2 className="text-xl mb-2">
            Total Users
          </h2>

          <p className="text-3xl font-bold text-cyan-400">
            12,450
          </p>
        </div>

        <div className="bg-slate-800 p-6 rounded-2xl">
          <h2 className="text-xl mb-2">
            Revenue
          </h2>

          <p className="text-3xl font-bold text-green-400">
            $48,200
          </p>
        </div>

        <div className="bg-slate-800 p-6 rounded-2xl">
          <h2 className="text-xl mb-2">
            Orders
          </h2>

          <p className="text-3xl font-bold text-pink-400">
            1,240
          </p>
        </div>

      </div>

    </div>

  )
}
export default Home