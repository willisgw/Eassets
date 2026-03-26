import axios from 'axios'
import React, { useState } from 'react'
import { Await, Link, useNavigate } from 'react-router-dom'

const Signin = () => {

  const [email,setEmail]=useState("")
  const [password,setPassword]=useState("")

  const navigate=useNavigate()
  // 3 states to show what is happening in the background

  const [loading,setLoading]=useState("")
  const [success,setSuccess]=useState("")
  const [error,setError] =useState("")

  // create the function handlesubmit
  const handlesubmit=async(e)=>{
    e.preventDefault()

    // update loading state
    setLoading("Please wait...")
  

  const formData=new FormData()
  formData.append("email",email)
  formData.append("password",password)

  try {
      const response=await axios.post("http://mambawillis.alwaysdata.net/api/signin",formData)
    if(response.data.user){
      setLoading("")
      setSuccess(response.data.message)
      navigate("/GetProduct")
    }
    else{
      setLoading("")
      setError(response.data.Message)
      setSuccess("")
    }
  } catch (error) {
    setLoading("")
    setSuccess("")
    setError(error.message)
  }

}

  return (
    <div className='row mt-4 justify-content-center'>
      <div className="col-md-6 card shadow p-4 ">
        <form action="" onSubmit={handlesubmit}>
          <h2 className='' >Signin</h2><br />
          {/* bind the states */}
          <h2 className="text-warning">{loading}</h2>
          <h2 className="text-success">{success}</h2>
          <h2 className="text-danger">{error}</h2>
          
          <input type="email" className='form-control ' placeholder='Email' required onChange={(e)=>setEmail(e.target.value)}/><br />
          <input type="password" className='form-control' placeholder='Password' required onChange={(e)=>setPassword(e.target.value)}/><br />
          <input type="submit" value="Signin" className='btn btn-primary w-100'/><br />
        </form><br />
         <p className=''> Don't have an account?   
          <Link to="/signup">Sign Up</Link></p>
      </div>
      
    </div>
  )
}

export default Signin
