import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import icon from '../assets/images/icon.jpg';
import image22 from "../assets/images/about.jpg";
import image24 from "../assets/images/b1.jpg";
import image25 from "../assets/images/b2.jpg";
import image26 from "../assets/images/b3.jpg";
import image27 from "../assets/images/b4.jpg";
function About() {
  return (
    <>
      
      <nav
        className="navbar navbar-expand-lg px-4 shadow-sm"
        style={{ backgroundColor: 'hsl(59, 65%, 68%) ' }}
      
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

    

   <section class="py-5 bg-light">
  <div class="container">

    <div class="row align-items-center g-5">

     
      <div class="col-md-6">
        <img src={image22}
             class="img-fluid rounded shadow" alt="Jewelry Shop"/>
      </div>

  
      <div class="col-md-6">
        <h2 class="fw-bold mb-3 text-warning">💎 About Jive Jewelry</h2>
<p class="text-muted">
Our jewelry shop offers a beautiful collection of gold, diamond, and gemstone
jewelry designed to bring elegance and style to every occasion. Each piece is
carefully crafted with high-quality materials and attention to detail.
</p>
        <p class="text-muted">
          At Jive Jewelry, we believe every piece of jewelry tells a story.
          Our collection features beautifully crafted gold, diamond, and
          gemstone designs created with precision and passion.
        </p>

        <p class="text-muted">
          We combine traditional craftsmanship with modern design to bring
          you elegant jewelry perfect for weddings, celebrations, and
          everyday luxury.
        </p>

       <Link to="/Contact" class="btn btn-dark px-4 py-2">
              Contact us
             </Link>
      </div>

    </div>

   
    <div class="row text-center mt-5 g-4">

      <div class="col-md-4">
        <div class="p-4 border rounded shadow-sm bg-white">
          <h5 class="fw-bold">✨ Premium Quality</h5>
          <p class="small text-muted">
            Our jewelry is crafted with high-quality gold, diamonds,
            and precious stones.
          </p>
        </div>
      </div>

      <div class="col-md-4">
        <div class="p-4 border rounded shadow-sm bg-white">
          <h5 class="fw-bold">💍 Elegant Designs</h5>
          <p class="small text-muted">
            Discover unique jewelry designs created for timeless beauty.
          </p>
        </div>
      </div>

      <div class="col-md-4">
        <div class="p-4 border rounded shadow-sm bg-white">
          <h5 class="fw-bold">⭐ Trusted Brand</h5>
          <p class="small text-muted">
            Trusted by thousands of happy customers for quality and service.
          </p>
        </div>
      </div>

    </div>

  </div>
</section>
<div className="container py-5">

  <h3 className="text-center fw-bold text-warning mb-3">
    🌟 Customer Favorites
  </h3>

  <p className="text-center text-muted mb-5">
    Our most popular jewellery pieces loved by customers for their beauty,
    craftsmanship, and timeless style.
  </p>

  <div className="row g-4">


    <div className="col-6 col-md-3">
      <div className="card border-0 shadow-sm text-center p-3">
        <img src={image24} className="img-fluid rounded mb-2" alt="Diamond Pendant"/>
        <h6 className="fw-bold">Diamond Pendant</h6>
        <p className="small text-muted">
          A stunning diamond pendant designed for elegance and grace.
        </p>
      </div>
    </div>

   
    <div className="col-6 col-md-3">
      <div className="card border-0 shadow-sm text-center p-3">
        <img src={image25} className="img-fluid rounded mb-2" alt="Gold Choker Necklace"/>
        <h6 className="fw-bold">Gold Choker Necklace</h6>
        <p className="small text-muted">
          Traditional gold choker necklace perfect for weddings.
        </p>
      </div>
    </div>

 
    <div className="col-6 col-md-3">
      <div className="card border-0 shadow-sm text-center p-3">
        <img src={image26} className="img-fluid rounded mb-2" alt="Ruby Ring"/>
        <h6 className="fw-bold">Ruby Ring</h6>
        <p className="small text-muted">
          Elegant ruby gemstone ring with a luxurious finish.
        </p>
      </div>
    </div>


    <div className="col-6 col-md-3">
      <div className="card border-0 shadow-sm text-center p-3">
        <img src={image27} className="img-fluid rounded mb-2" alt="Gold Anklet"/>
        <h6 className="fw-bold">Gold Anklet</h6>
        <p className="small text-muted">
          Beautiful gold anklet crafted with delicate design.
        </p>
      </div>
    </div>

  </div>

</div>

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

export default About;