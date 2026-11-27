import axios from 'axios'
import { useFormik } from 'formik'
import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import * as yup from "yup"

const Login = ({setIsLoggedIn}) => {
    const navigate = useNavigate()
   const formik =  useFormik({
    initialValues:{
        email:"",
        password:""
    },
    validationSchema:yup.object({
        email:yup
        .string()
        .required("email is required")
        .email("invalid email"),
        password:yup
        .string()
        .required("password is required")
    }),
    onSubmit: async(values)=>{
        try{
            const response =await axios.post("/login",values)
            toast.success("login Successfully")
            setIsLoggedIn(true)
            formik.resetForm()
            navigate("/home")



        }catch(error){
            toast.error(error.response.data.message)
            formik.resetForm

        }
    }
   })
  return (
    <div >
     <form className='login_container'  onSubmit={formik.handleSubmit}>
         <label>email</label>
      <input type='email' name='email' value={formik.values.email} onChange={formik.handleChange}  onBlur={formik.handleBlur}/>
      {formik.touched.email && formik.errors.email && (
                    <p className="error">{formik.errors.email}</p>
                )}
      <label>Password</label>
      <input type='password'  name='password' value={formik.values.password} onChange={formik.handleChange}  onBlur={formik.handleBlur}  autoComplete="new-password"/>
       {formik.touched.password && formik.errors.password && (
                    <p className="error">{formik.errors.password}</p>
                )}
      <button type='submit'>login</button>

      <Link to="/forgot"> forgot password</Link>

      
     </form>
    </div>
  )
}

export default Login
