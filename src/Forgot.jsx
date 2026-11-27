import axios from 'axios'
import { useFormik } from 'formik'
import React from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import * as yup from "yup"
const Forgot = () => {
    const navigate =useNavigate()
    const formik = useFormik({
        initialValues:{
            email:""
        },
        validationSchema:yup.object({
            email:yup
            .string()
            .email("invalid email")
            .required("email required")
        }),
        onSubmit:async (values)=>{
            try {
                const response = await axios.post("/forgot",values)
                toast.success(response.data.message);
                formik.resetForm()
                navigate("/home")
                
            } catch (error) {
                toast.error(error.response?.data?.message||"something wrong")
            }
        }
    })
  return (
    <div>
      <h1>Forgot password</h1>
      <form onSubmit={formik.handleSubmit}>
        <label>Email</label>
        <input type='email' name='email' value={formik.values.email} onChange={formik.handleChange} onBlur={formik.handleBlur}></input>
        {formik.touched.email && formik.errors.email && (
    <p>{formik.errors.email}</p>
)}
        <button type='submit'>Send Reset Link</button>
      </form>
    </div>
  )
}

export default Forgot
