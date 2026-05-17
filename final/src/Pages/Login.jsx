import React from 'react' 
import { useState } from "react"
import { signInWithEmailAndPassword } from "firebase/auth"
import { auth } from "../services/firebase"
const Login = () => {

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const loginUser = async () => {

    try {
      await signInWithEmailAndPassword(
        auth,
        email,
        password
      )

      alert("Login Success")

    } catch (error) {

      alert(error.message)

    }
  }

const Login = () => {
  return (
    <div className="w-full h-screen flex items-center justify-center bg-slate-950">

      <div className="bg-slate-900 p-8 rounded-2xl w-400px">

        <h1 className="text-3xl font-bold mb-6 text-center text-cyan-400">
          Login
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
          onClick={loginUser}
          className="w-full bg-cyan-500 p-3 rounded-lg hover:bg-cyan-600 transition"
        >
          Sign In
        </button>

      </div>

    </div>

  )
}}

export default Login
