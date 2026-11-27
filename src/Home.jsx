import React from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'

const Home = ({isLoggedIn,setIsLoggedIn}) => {
    const handleLogout = ()=>{
        localStorage.removeItem("isLoggedIn")
        setIsLoggedIn(false)
        toast.success("logged out successfully")
    }
  return (
    <div>
     {
        isLoggedIn ?( <>
        <button>profile</button>
      <button onClick={handleLogout}>logout</button>
        </>)
        :(
            <>
            <Link to="/login"><button>login</button></Link>
            <Link to="/register"><button>register</button></Link>
            </>
        )
     }
    </div>
  )
}

export default Home
