import axios from 'axios'
import React, { use, useState } from 'react'
import { Await } from 'react-router-dom'

const Addproduct = () => {
  const [productname,setProductname]=useState("")
  const [productdescription,setProductdescription]=useState("")
  const [productcost,setProductcost]=useState("")
  const [productphoto,setProductphoto]=useState("")


  const [loading,setLoading]=useState("")
  const [success,setSuccess]=useState("")
  const [error,setError]=useState("")



  const handlesubmit=async(e)=>{
    e.preventDefault()


    setLoading("Please wait...")

    const formData=new FormData()
    formData.append("product_name",productname)
    formData.append("product_description",productdescription)
    formData.append("product_cost",productcost)
    formData.append("product_photo",productphoto)

  
  try {
  const response=await axios.post("http://mambawillis.alwaysdata.net/api/add_product",formData)
  setSuccess(response.data.Message)    
  setLoading("")
  setError("")





  // reset the form
  setProductname("")
  setProductdescription("")
  setProductcost("")
  setProductphoto("")
  } catch (error) {
    setLoading("")
    setSuccess("")
    setError(error.message )
  }

} 
  return (
    <div className='row mt-4 justify-content-center'>
      <div className="col-md-6 p-4 card shadow">
    <form action="" onSubmit={handlesubmit}>
      <h1>Add assets</h1>
    <h2 className="text-primary">{loading}</h2>
    <h2 className="text-success">{success}</h2>
    <h2 className="text-danger">{error}</h2>

      <input type="text" className="form-control" placeholder='Enter asset name' onChange={(e)=>setProductname(e.target.value)} required/><br />
      <textarea name="" id="" cols="57" rows="3" placeholder='Describe your asset' className='form-control' onChange={(e)=>setProductdescription(e.target.value)} required></textarea><br />
      <input type="number" className="form-control" placeholder='Enter asset cost' onChange={(e)=>setProductcost(e.target.value)} required /><br />
      <input type="file" className='form-control' required accept='image/*' onChange={(e)=>setProductphoto(e.target.files[0])}/><br />
      <input type="submit" className="btn btn-outline-primary w-100" value="Upload asset"  />
    </form>
      </div>
    </div>
  )
}

export default Addproduct
