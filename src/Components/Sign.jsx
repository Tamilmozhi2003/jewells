import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import icon from '../assets/images/icon.jpg';

function Contact() {
  return (
    <>
      
      <nav
        className="navbar navbar-expand-lg px-4 shadow-sm"
        style={{ backgroundColor: 'hsl(59, 65%, 68%)' }}
      
      >
        <div className="container-fluid">
          {/* Brand Logo + Text */}
          <Link className="navbar-brand text-black fw-bold d-flex align-items-center" to="/">
            <img
              src={icon}
              alt="logo"
              className="img-fluid me-2"
              loading="eager"
              style={{ width: "45px", height: "45px", borderRadius: "8px" }}
            />
      JEWELLARY
          </Link>
      
          {/* Toggler */}
          <button
            className="navbar-toggler bg-white mx-2"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbar"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
      
          {/* Menu Items */}
          <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
            <ul className="navbar-nav align-items-lg-center">
              <li className="nav-item mx-2">
                <Link to="/" className="nav-link text-black d-flex align-items-center">Home</Link>
              </li>
           <li className="nav-item mx-2">
                <Link to="/Products" className="nav-link text-black d-flex align-items-center">products</Link>
              </li>
              <li className="nav-item mx-2">
                <Link to="/About" className="nav-link text-black d-flex align-items-center">About</Link>
              </li>
              
              <li className="nav-item mx-2">
                <Link to="/Contact" className="nav-link text-black d-flex align-items-center">Contact</Link>
              </li>
               
      
              <li className="nav-item mx-2 px-2">
                <form className="d-flex" role="search">
                  <input
                    className="form-control"
                    type="search"
                    placeholder="Search..."
                    aria-label="Search"
                  />
                 
                </form>
              
      </li>
      <li className="nav-item mx-2 py-2">
          <a href="tel:+91 9953467892" className="btn btn-success">
            📞 Call Us: +91 9953467892
          </a>
        </li>
              
      
              {/* Login Button */}
              <li className="nav-item mx-2">
                <Link
                  to="/login"
                  className="btn btn-primary fw-bold  px-3 py-1 d-flex align-items-center"
                >
                  Login
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
      <section class="vh-100 d-flex align-items-center bg-light">
  <div class="container">
    <div class="row justify-content-center">

      <div class="col-md-6">
        <div class="card shadow border-0 p-4">

          <h3 class="text-center fw-bold text-warning mb-4">
            💎 Jewelry Shop Sign Up
          </h3>

          <form>

            <div class="row">
              <div class="col-md-6 mb-3">
                <label class="form-label">First Name</label>
                <input type="text" class="form-control" placeholder="First Name"/>
              </div>

              <div class="col-md-6 mb-3">
                <label class="form-label">Last Name</label>
                <input type="text" class="form-control" placeholder="Last Name"/>
              </div>
            </div>

            <div class="mb-3">
              <label class="form-label">Email Address</label>
              <input type="email" class="form-control" placeholder="Enter your email"/>
            </div>

            <div class="mb-3">
              <label class="form-label">Password</label>
              <input type="password" class="form-control" placeholder="Create password"/>
            </div>

            <div class="mb-3">
              <label class="form-label">Confirm Password</label>
              <input type="password" class="form-control" placeholder="Confirm password"/>
            </div>

            <button class="btn btn-dark w-100">Sign Up</button>

            <p class="text-center mt-3 small">
              Already have an account? 
              <a href="#" class="text-warning">Login</a>
            </p>

          </form>

        </div>
      </div>

    </div>
  </div>
</section>
    
<footer class="bg-dark text-light pt-5 pb-3">
  <div class="container">
    <div class="row">

     
      <div class="col-md-3 mb-4">
        <h5 class="fw-bold text-warning">💎 Jive Jewelry</h5>
        <p class="small">
          Discover elegant gold, diamond, and gemstone jewelry crafted
          with perfection for every special moment.
        </p>
      </div>


      <div class="col-md-3 mb-4">
        <h6 class="fw-bold text-warning">Jewelry Categories</h6>
        <ul class="list-unstyled">
          <li><a href="#" class="text-light text-decoration-none">Gold Jewelry</a></li>
          <li><a href="#" class="text-light text-decoration-none">Diamond Jewelry</a></li>
          <li><a href="#" class="text-light text-decoration-none">Rings</a></li>
          <li><a href="#" class="text-light text-decoration-none">Necklaces</a></li>
          <li><a href="#" class="text-light text-decoration-none">Bracelets</a></li>
        </ul>
      </div>

     <div class="col-md-3 mb-4">
        <h5 class="fw-bold text-warning">Store Hours</h5>
        <p class="small mb-1">Monday - Friday : 10:00 AM – 8:00 PM</p>
        <p class="small mb-1">Saturday : 10:00 AM – 9:00 PM</p>
        <p class="small">Sunday : 11:00 AM – 6:00 PM</p>
      </div>
    
      <div class="col-md-3 mb-4">
        <h6 class="fw-bold text-warning">Contact Us</h6>
        <p class="small mb-1">📍 123 Gold Street, Jewelry Market</p>
        <p class="small mb-1">📞 +91 98765 43210</p>
        <p class="small mb-2">✉ info@jivejewelry.com</p>

   
        <div>
          <a href="#" class="text-light me-3">Facebook</a>
          <a href="#" class="text-light me-3">Instagram</a>
          <a href="#" class="text-light">Twitter</a>
        </div>
      </div>

    </div>

    <hr class="border-secondary"></hr>

    <div class="text-center small">
      © 2026 Jive Jewelry Shop | All Rights Reserved
    </div>
  </div>
</footer>


      </>
  );
}

export default Contact;