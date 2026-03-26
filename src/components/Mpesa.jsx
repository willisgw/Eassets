import axios from 'axios'
import React, { useState } from 'react'
import { useLocation } from 'react-router-dom'

const Mpesa = () => {

  // unpackage the data
  const {product}=useLocation().state||{}
  const [message,setMessage]=useState("")
  const [error,setError]=useState("")
  const [phone,setPhone]=useState("")

  const handlesubmit=async(e)=>{
    e.preventDefault()
    setMessage("Please wait as we process your request...")

    const formData=new FormData()
    formData.append("phone",phone)
    formData.append("amount",product.product_cost)

    const response=await axios.post("http://mambawillis.alwaysdata.net/api/mpesa_payment",formData)

    setMessage(response.data.message)




}

const imgurl="http://mambawillis.alwaysdata.net/static/images/"
  return (
    <div className='row justify-content-center'>
      <h2 className='text-success mt-3'>Lipa na Mpesa</h2>
      <h2>{message}</h2>
      <div className="col-md-6 p-3">
        <div className="card shadow h-50 ">
          <img src={imgurl+product.product_photo} alt="" height="350px"/>

          <div className="card-body">
            <h5 className="text-info ">{product.product_name}</h5>
            <p className='text-muted'>{product.product_description}</p>
            <b className="text-warning ">{product.product_cost}</b>
            <form action="" onSubmit={handlesubmit}>
              <input type="tel" className='form-control p-2' placeholder='Enter phone(2547XXXXXXXX)' onChange={(e)=>setPhone(e.target.value)}/><br />
              <button type="submit"className='btn btn-success w-100'>Make Payment</button>
            </form>
            <img src="" alt="" />
          </div>
        </div>
      </div>
      
    </div>
  )
}

export default Mpesa
