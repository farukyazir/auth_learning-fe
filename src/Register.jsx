import { useFormik } from 'formik'
import * as yup from "yup"
import React from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'

const Register = ({setIsLoggedIn}) => {
    const navigate = useNavigate()
    const formik = useFormik({
        initialValues:{
            name:"",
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
            .min(4,"password must be 4 character")
        }),
        onSubmit: async(values)=>{
            try{
                const response = await axios.post("/user",values)
                toast.success(response.data.message)
                localStorage.setItem("isLoggedIn","true")
                formik.resetForm()
                setIsLoggedIn(true)
                navigate("/home")
                

            }catch(error){
                 console.log("Frontend error:", error.response?.data);
                toast.error(error.response?.data?.message)
                formik.resetForm();
            }
        }
    })
  return (
    <div >
      <form className='form_container' onSubmit={formik.handleSubmit}>
        <label>name</label>
        <input type='text'name='name' value={formik.values.name} onChange={formik.handleChange}/>
        <label>email</label>
        <input type='email' name='email' value={formik.values.email} onChange={formik.handleChange}  onBlur={formik.handleBlur}/>
         {formik.touched.email && formik.errors.email && (
                    <p className="error">{formik.errors.email}</p>
                )}
        <label>password</label>
        <input type='password' name='password' value={formik.values.password} onChange={formik.handleChange}  onBlur={formik.handleBlur}  autoComplete="new-password"/>
        {formik.touched.password && formik.errors.password && (
                    <p className="error">{formik.errors.password}</p>
                )}
        <button type='submit'>Register</button>
      </form>
    </div>
  )
}

export default Register
