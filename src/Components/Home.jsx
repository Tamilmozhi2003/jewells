import React from "react";
import { Link } from "react-router-dom";
import "../assets/style/style.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import icon from "../assets/images/icon.jpg";
import image1 from "../assets/images/img1.jpg";
import image2 from "../assets/images/img2.jpg";
import image3 from "../assets/images/img3.jpg";
import image4 from "../assets/images/c1.jpg";
import image5 from "../assets/images/c2.jpg";
import image6 from "../assets/images/c3.jpg";
import image7 from "../assets/images/c4.jpg";
import image8 from "../assets/images/c5.jpg";
import image9 from "../assets/images/c6.jpg";
function Home() {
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

 <div className="text-dark">

      
        <section
          className="text-center text-black d-flex align-items-center justify-content-center"
          style={{
            backgroundImage: `url(${image1})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            height: '90vh',
          }}
        >
          <div class="container py-5">
  <div class="row justify-content-center text-center">
    
    <div class="col-md-6">
      <h1 class="fw-bold text-warning">💎 Elegant Jewelry Collection</h1>
      
      <p class="mb-4 fw-bold">
        Discover our beautiful collection of gold, diamond, and gemstone
        jewelry crafted to bring elegance and sparkle to every special occasion.
      </p>

      <Link to="/Products" class="btn btn-dark px-4 py-2">
        Shop Now
      </Link>
    </div>

  </div>
</div>

</section>
</div>


<section class="container my-5">
<div class="row g-4">


<div class="col-md-6">
<div class="card border-0 shadow banner">
<img src={image2} class="card-img"/>
<div class="card-img-overlay d-flex flex-column justify-content-center">

</div>
</div>
</div>


<div class="col-md-6">
<div class="card border-0 shadow banner">
<img src={image3} class="card-img"/>
<div class="card-img-overlay d-flex flex-column justify-content-center text-end pe-4">

</div>
</div>
</div>

</div>
</section>


<section class="container text-center my-5">

<h1 class="text-danger fw-bold">On Designs</h1>
<h2 class="fw-bold mb-4">Shop by Category</h2>

<div class="row g-4 category">

<div class="col-6 col-md-2">
<img src={image4}/>
<p>Ring</p>
</div>

<div class="col-6 col-md-2">
<img src={image5}/>
<p>Necklace</p>
</div>

<div class="col-6 col-md-2">
<img src={image6}/>
<p>Ear Ring</p>
</div>

<div class="col-6 col-md-2">
<img src={image7}/>
<p>Bangles</p>
</div>

<div class="col-6 col-md-2">
<img src={image8}/>
<p>Pendant</p>
</div>

<div class="col-6 col-md-2">
<img src={image9}/>
<p>Bracelet</p>
</div>

</div>

</section>

<div class="container py-5">

  <h2 class="text-center fw-bold mb-4">Customer Ratings & Reviews</h2>
  <p class="text-center text-muted mb-5">
    See what our customers say about our beautiful jewelry collection and service.
  </p>

  <div class="row g-4">

    <div class="col-md-4">
      <div class="card shadow border-0 p-4 text-center">
        <h5 class="fw-bold">Anita Sharma</h5>
        <p class="text-warning fs-5">★★★★★</p>
        <p class="text-muted">
          The diamond ring I purchased is absolutely stunning.
          Excellent quality and great customer service!
        </p>
      </div>
    </div>

    <div class="col-md-4">
      <div class="card shadow border-0 p-4 text-center">
        <h5 class="fw-bold">Rahul Verma</h5>
        <p class="text-warning fs-5">★★★★☆</p>
        <p class="text-muted">
          Beautiful gold necklace with elegant design.
          My wife loved it so much. Highly recommended.
        </p>
      </div>
    </div>

    <div class="col-md-4">
      <div class="card shadow border-0 p-4 text-center">
        <h5 class="fw-bold">Priya Nair</h5>
        <p class="text-warning fs-5">★★★★★</p>
        <p class="text-muted">
          Amazing jewelry collection and fast delivery.
          I will definitely shop here again.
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

export default Home;