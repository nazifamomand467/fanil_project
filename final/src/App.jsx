import React from 'react';
import './App.css';
import './index.css'
import { Route, Routes } from 'react-router-dom';
import { BrowserRouter } from 'react-router-dom';
import { Link } from 'react-router-dom';
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Analytics from './pages/Analytics';
import Home from "./pages/Home";
import Login from './pages/Login';
import Register from './Pages/Register';
import Settings from './pages/Settings';
import Users from './pages/Users';
import AppRoutes from "./routes/AppRoutes";
import Firebase from "./services/Firebase"


const App = () => {
  return (
     <div className="flex">
      <Login />
      <Navbar />
      <Sidebar />
      <Analytics />
      <Home />
      <Register />
      <Settings />
      <Users />
      {/* <AppRoutes /> */}
      {/* <Firebase /> */}

      {/* <Routes>
        <Route path='/'element={<Login/>}/>
        <Route path='/Navbar'element={<Navbar/>}/>
        <Route path='/Sidebar'element={<Sidebar/>}/>
        <Route path='/Analytics'element={<Analytics/>}/>
        <Route path='/Home'element={<Home/>}/>
        <Route path='/Login'element={<Login/>}/>
        <Route path='/Register'element={<Register/>}/>
        <Route path='/Settings'element={<Settings/>}/>
        <Route path='/Users'element={<Users/>}/>
        <Route path='/AppRoutes'element={<AppRoutes/>}/>
        <Route path='/Firebase'element={<Firebase/>}/>
      </Routes> */}
      </div>
  )
}
export default App

