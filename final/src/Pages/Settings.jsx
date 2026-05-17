import React from 'react'

const Settings = () => {
  return (
    <div className="p-8">

      <h1 className="text-4xl font-bold mb-8">
        Settings
      </h1>

      <div className="bg-slate-800 p-6 rounded-2xl">

        <div className="mb-5">
          <label className="block mb-2">
            Username
          </label>

          <input
            type="text"
            className="w-full p-3 rounded-lg bg-slate-900 outline-none"
          />
        </div>

        <div>
          <label className="block mb-2">
            Email
          </label>

          <input
            type="email"
            className="w-full p-3 rounded-lg bg-slate-900 outline-none"
          />
        </div>

      </div>

    </div>

  )
}
export default Settings
