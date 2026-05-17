import React from 'react'
import { useState } from "react"
import { createUserWithEmailAndPassword } from "firebase/auth"
import { auth } from "../services/firebase"

const Register = () => {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const registerUser = async () => {

    try {

      await createUserWithEmailAndPassword(
        auth,
        email,
        password
      )

      alert("Account Created")

    } catch (error) {

      alert(error.message)

    }

  }
  return (
    <div className="w-110px h-110 flex items-center justify-center bg-slate-950 m-10px p-10px">

      <div className="bg-slate-900 p-8 rounded-2xl w-100px">

        <h1 className="text-3xl font-bold mb-6 text-center text-cyan-400">
          Register
        </h1>

        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 mb-4 rounded-lg bg-slate-800 outline-none"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 mb-4 rounded-lg bg-slate-800 outline-none"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={registerUser}
          className="w-full bg-cyan-500 p-3 rounded-lg hover:bg-cyan-600 transition"
        >
          Create Account
        </button>

      </div>

    </div>

  )
}
export default Register
