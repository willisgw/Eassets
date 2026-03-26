import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='row'>
        <div className="col-md-12">
            <nav className="navbar navbar-expand-lg bg-white shadow">
                <div className="container-fluid">
                    <Link className='navbar-brand text-warning'>Eassets</Link>

                    <button className='navbar-toggler' type='button' data-bs-toggle="collapse" data-bs-target="#navbar-nav"> 
                        <span className='navbar-toggler-icon'></span>
                    </button>


                    <div className="collapse navbar-collapse" id='navbar-nav'>
                        <div className="navbar-nav me-auto">
                            <div className="nav-item">
                                <Link to="/Addproduct" className='nav-link'>Add assets</Link>
                            </div>
                            <div className="nav-item">
                                <Link to="/Getproduct" className='nav-link'>Available assets</Link>
                            </div>
                        </div>
                        <div className="navbar-nav ms-auto">
                            <div className="nav-item">
                                <Link to="/Signin" className="nav-link bg-primary rounded-pill">Signin</Link><br />
                            </div>
                            <div className="nav-item">
                                <Link to="/Signup" className='nav-link bg-info rounded-pill'>Signup</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>
        </div>
    </div>
  )
}

export default Navbar