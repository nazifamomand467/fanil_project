import React from 'react'
import { useEffect, useState } from "react"
import axios from "axios"

const Users = () => {

  const [users, setUsers] = useState([])
  const getUsers = async () => {
  const response = await axios.get( "https://jsonplaceholder.typicode.com/users" )
  
    setUsers(response.data)

  }

  useEffect(() => {  getUsers()}, [])

  return (
    <div className="p-8">

      <h1 className="text-4xl font-bold mb-8">
        Users
      </h1>

      <div className="bg-slate-800 rounded-2xl overflow-hidden">

        <table className="w-full">

          <thead className="bg-slate-900">

            <tr>
              <th className="p-4 text-left">Name</th>
              <th className="p-4 text-left">Email</th>
              <th className="p-4 text-left">Website</th>
            </tr>

          </thead>

          <tbody>

            {users.map((user) => (

              <tr
                key={user.id}
                className="border-b border-slate-700"
              >

                <td className="p-4">
                  {user.name}
                </td>

                <td className="p-4">
                  {user.email}
                </td>

                <td className="p-4">
                  {user.website}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>

  )
}
export default Users