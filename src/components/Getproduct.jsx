import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Getproduct = () => {

  const navigate=useNavigate()


const [products,setProducts]=useState([])
const [loading,setLoading]=useState("")
const [error,setError] =useState("")


// function to handle get product process

const getproduct=async()=>{
  setLoading("Please wait we are retrieving products...")


  try {
    const response=await axios.get("http://mambawillis.alwaysdata.net/api/get_product")
    setLoading("")
    setProducts(response.data)
    setError("")
  } catch (error) {
    setLoading("")
    setError(error.message)
  }
}

useEffect(()=>{
  getproduct()
},[])
const imgurl="http://mambawillis.alwaysdata.net/static/images/"
  return (
    
    <div className='row'>
      <h2 className='text-light'>Available assets</h2>
      <section class="row">
            <div class="col-md-12">
               <div class="carousel slide" data-bs-ride="carousel" id="mycarousel">
                  <div class="carousel-inner">
                     {/* <!-- image 1 --> */}
                      <div class="carousel-item active">
                        <img src="/image/car.jpeg" alt="slide 1" class="w-100 d-block "height={290}/>
                      </div>
                      {/* <!-- image 2 --> */}
                       <div class="carousel-item">
                        <img src="image/house.jpeg" alt="slide 2" class="w-100 d-block" height={290}/>
                       </div>
                       {/* <!-- image 3 --> */}
                        <div class="carousel-item">
                           <img src="image/furniture.jpeg" alt="slide 3" class="w-100 d-block" height={290}/>
                        </div>
                        {/* <!-- image 4 --> */}
                         <div class="carousel-item">
                           <img src="image/jewelry.jpeg" alt="slide 4" class="w-100 d-block" height={290}/>
                        </div>
                  </div>
                  <a href="#mycarousel" class="carousel-control-prev" data-bs-slide="prev">
                     <span class="carousel-control-prev-icon bg-danger"></span>
                  </a>
                  <a href="#mycarousel" class="carousel-control-next" data-bs-slide="next">
                     <span class="carousel-control-next-icon bg-danger"></span>
                  </a>
               </div>
            </div>
         </section>
      <h2 className="text-primary">{loading}</h2>
      <h2 className="text-danger">{error}</h2>

      {products.map((product)=>(

      <div className="col-md-3 justify-content-center">
        <div className="card shadow  mb-4 h-80" >
          <img src={imgurl+product.product_photo} alt="" height="250px"/>

          <div className="card-body">
            <h5>{product.product_name}</h5>
            <p className="text-muted">{product.product_description}</p>
            <b className="text-warning">{product.product_cost}</b><br />
            <button className='btn btn-outline-primary w-100' onClick={()=>navigate("/mpesa",{state:{product}})}>Purchase now</button>
          </div>
        </div>
      </div>))}
      
    </div>
  )
}

export default Getproduct
