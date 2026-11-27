import axios from 'axios';
import { useFormik } from 'formik';
import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { toast } from 'react-toastify';
import * as yup from "yup"

const ResetPass = () => {
  const navigate = useNavigate()

const {token}=useParams();
const [isLoading,setIsLoading]=useState(true)
const [isValidToken,setIsValidToken]=useState(false)

useEffect(()=>{
  const verifyToken = async ()=>{
    try {
      await axios.get("/verifytoken",{
        headers:{
          Authorization:`Bearer ${token}`
        }
      })
      setIsValidToken(true)
      
    } catch (error) {
      toast.error(error.response?.data?.message)
      setIsValidToken(false)
    }finally{
      setIsLoading(false)
    }

  }
  verifyToken();
},[token])

const formik= useFormik({
  initialValues:{
    newpassword:"",
    confirmpassword:""
  },
  validationSchema:yup.object({
    newpassword:yup
    .string()
    .required("password is required"),
    confirmpassword:yup
    .string()
    .required("password is required")
    .oneOf(
      [yup.ref("newpassword")],
      "password do not match"
    )
  }),
  onSubmit:async (values)=>{
    try {
      const response = await axios.put("/changepass",{newpassword:values.newpassword},
        {headers:{
          Authorization:`Bearer ${token}`}
        }
      )
      toast.success(response.data.message)
      formik.resetForm()
      navigate("/login")
      
    } catch (error) {
      toast.error(
        error.response?.data?.message||"server error"
      )
      
    }

  }
})

if(isLoading){
  return(
    <div>
      <h2>verifying link</h2>
    </div>
  )
}

if(!isValidToken){
  return(
    <div>
      <h2>invalid or expired</h2>
      <Link to="/forgot"> request new link</Link>
    </div>
  )
}

  return (
    <div>
      
      <h1>reset</h1>
      <form onSubmit={formik.handleSubmit}>
        <label>New password</label>
        <input type='password' {...formik.getFieldProps("newpassword")}/>
        {
          formik.touched.newpassword &&
          formik.errors.newpassword &&
          <div>
            {formik.errors.newpassword}
          </div>
        }
        <label>Confirm password</label>
        <input type='password' {...formik.getFieldProps("confirmpassword")}/>
        {
          formik.touched.confirmpassword &&
          formik.errors.confirmpassword &&
          <div>
            {formik.errors.confirmpassword}
          </div>
        }
        <button type='submit'>change password</button>
      </form>

     
    </div>
  )
}

export default ResetPass
