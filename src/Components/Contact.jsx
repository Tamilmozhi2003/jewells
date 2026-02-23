import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import icon from '../assets/images/icon.jpg';
import image23 from "../assets/images/cont.jpg";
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
    
<section class="py-5">
  <div class="container">

    <h2 class="text-center fw-bold text-warning mb-4">💎 Contact Our Jewelry Store</h2>
    <p class="text-center text-muted mb-5">
      Have questions about our jewelry collection? Get in touch with us.
    </p>

    <div class="row g-4">

      
      <div class="col-md-5">
        <div class="card border-0 shadow p-4 h-100">

          <h5 class="fw-bold mb-3">Store Information</h5>

          <p><strong>📍 Address:</strong>
          123 Gold Street, Jewelry Market, India</p>

          <p><strong>📞 Phone:</strong>
          +91 98765 43210</p>

          <p><strong>✉ Email:</strong>
          info@jivejewelry.com</p>

          <p><strong>⏰ Working Hours:</strong>
          Mon - Sat : 10:00 AM - 8:00 PM</p>

        </div>
      </div>

     
      <div class="col-md-7">
        <div class="card border-0 shadow p-4">

          <h5 class="fw-bold mb-3">Send Us a Message</h5>

          <form>

            <div class="row mb-3">
              <div class="col">
                <input type="text" class="form-control" placeholder="First Name"/>
              </div>

              <div class="col">
                <input type="text" class="form-control" placeholder="Last Name"/>
              </div>
            </div>

            <div class="mb-3">
              <input type="email" class="form-control" placeholder="Email Address"/>
            </div>

            <div class="mb-3">
              <textarea class="form-control" rows="4" placeholder="Your Message"></textarea>
            </div>

            <button class="btn btn-dark px-4">Send Message</button>

          </form>

        </div>
      </div>

    </div>

  </div>
</section>
<div className="mt-3 mb-3">
  <img src={image23} className="d-block w-100" alt="jewellary Shop" />
</div>

<section class="py-5 bg-light">
  <div class="container">

    <h2 class="text-center fw-bold text-warning mb-4">💎 Why Contact Us</h2>
    <p class="text-center text-muted mb-5">
      Our jewelry experts are here to help you choose the perfect piece for every special moment.
    </p>

    <div class="row g-4 text-center">

     
      <div class="col-md-4">
        <div class="p-4 border rounded shadow-sm bg-white h-100">
          <h5 class="fw-bold">💍 Custom Jewelry Design</h5>
          <p class="text-muted small">
            Contact us to create personalized jewelry designs for weddings,
            engagements, and special occasions.
          </p>
        </div>
      </div>

      
      <div class="col-md-4">
        <div class="p-4 border rounded shadow-sm bg-white h-100">
          <h5 class="fw-bold">✨ Product Information</h5>
          <p class="text-muted small">
            Get detailed information about our gold, diamond, and gemstone
            jewelry collections and latest arrivals.
          </p>
        </div>
      </div>

     
      <div class="col-md-4">
        <div class="p-4 border rounded shadow-sm bg-white h-100">
          <h5 class="fw-bold">⭐ Customer Support</h5>
          <p class="text-muted small">
            Our team is ready to assist you with orders, pricing,
            and any questions about our jewelry products.
          </p>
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