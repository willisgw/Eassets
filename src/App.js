import logo from './logo.svg';
import './App.css';
import Signup from './components/Signup';
import Signin from './components/Signin';
import Addproduct from './components/Addproduct';
import Getproduct from './components/Getproduct';
import Mpesa from './components/Mpesa';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
function App() {
  return (
    <BrowserRouter>
    <div className="App ">
      <header className="App-header">
        <h1 className='text-light'>Digital asset hub</h1>
      </header>
      <Navbar/>

    <Routes>  
      <Route path='/signup' element={<Signup/>}/>
      <Route path='/signin' element={<Signin/>}/>
      <Route path='/Addproduct' element={<Addproduct/>}/>
      <Route path='/Getproduct' element={<Getproduct/>}/>
      <Route path='/mpesa' element={<Mpesa/>}/>

    </Routes><br /><br />
    <footer >    <section className="row bg-warning align-bottom " id='spy'>
    <div className="col-md-4">
      <h3 className='text-white'>About us</h3>
      <p>We are located in over 50 countries with our branches near you so as to ensure your deliveries reach you as soon as posssible</p>
      </div>
      
      <div className="col-md-4">
        <h3 className="text-white">Send us Feedback</h3>
        <textarea name="" id="" className='form-control' placeholder='Your comments'></textarea><br />
        <button className='btn btn-outline-primary'>Send Message</button>
      </div>
      <div className="col-md-4">
        <h3 className="text-white">Contact us</h3>
        <b><p>Find us on</p></b>
        <a href="http://instagram.com" target='blank'>
        <img src="/image/in.png" alt="" /></a>
        <a href="http://facebook.com "target='blank'>
        <img src="/image/fb.png" alt="" />
        </a>
        <a href="http://x.com" target="_blank">
        <img src="/image/x.png" alt="" /></a>
        <h4>Find us on email</h4>
        <a href="mailto:eassets@gmail.com" className='btn btn-outline-info'>Send us an Email</a><br /><br />
        <a href="tel:+25412345678" className='btn btn-outline-info'>Call us</a>
      </div>
      </section>
      </footer>

    </div>
    </BrowserRouter>

    
  );
}

export default App;
