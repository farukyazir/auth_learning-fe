import React, { useState } from 'react'
import './App.css'
import Register from './Register'
import { ToastContainer } from 'react-toastify'
import "react-toastify/dist/ReactToastify.css"
import { Navigate, Route, Routes } from 'react-router-dom'
import Home from './Home'
import Login from './Login'
import Forgot from './Forgot'
import ResetPass from './ResetPass'
const App = () => {
  const status = localStorage.getItem("isLoggedIn")
  const [isLoggedIn,setIsloggedIn]=useState(status===true)
  return (
    <div>
       <ToastContainer/>
       <Routes>
         <Route path="/" element={<Navigate to="/register" />} />
        <Route path='/home' element={<Home setIsLoggedIn={setIsloggedIn} isLoggedIn={isLoggedIn}/>}/>
        <Route path='/register' element={<Register isLoggedIn={isLoggedIn} setIsLoggedIn={setIsloggedIn}/>}/>
        <Route path='/login' element={<Login setIsLoggedIn={setIsloggedIn}/>}/>
        <Route path='/forgot' element={<Forgot/>}/>
        <Route path='resetpass/:token' element={<ResetPass/>}/>
       </Routes>
    </div>
  )
}

export default App
