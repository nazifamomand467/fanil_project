import React from 'react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts"

const data = [
  { name: "Jan", users: 400 },
  { name: "Feb", users: 700 },
  { name: "Mar", users: 1200 },
  { name: "Apr", users: 900 },
  { name: "May", users: 1700 },
]

const Analytics = () => {
  return (
    <div className="p-8">

      <h1 className="text-4xl font-bold mb-8">
        Analytics
      </h1>

      <div className="bg-slate-800 p-5 rounded-2xl">

        <ResponsiveContainer width="100%" height={400}>

          <LineChart data={data}>

            <XAxis dataKey="name" />

            <YAxis />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="users"
              stroke="#06b6d4"
              strokeWidth={3}
            />

          </LineChart>

        </ResponsiveContainer>

      </div>

    </div>

  )
}
export default Analytics