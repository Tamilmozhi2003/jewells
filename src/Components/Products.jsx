import React,{useEffect} from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import icon from '../assets/images/icon.jpg';
import Aos from 'aos';
import 'Aos/dist/aos.css';
import image10 from "../assets/images/p1.jpg";
import image11 from "../assets/images/p2.jpg";
import image12 from "../assets/images/p3.jpg";
import image13 from "../assets/images/p4.jpg";
import image14 from "../assets/images/p5.jpg";
import image15 from "../assets/images/p6.jpg";
import image16 from "../assets/images/p7.jpg";
import image17 from "../assets/images/p8.jpg";
import image18 from "../assets/images/p9.jpg";
import image19 from "../assets/images/p10.jpg";
import image20 from "../assets/images/p11.jpg";
import image21 from "../assets/images/p12.jpg";
function product() {
useEffect(() => {
    Aos.init({
      duration: 800,
      once: true,
    });
  }, []);
  return (
    <>
      
      <nav
        className="navbar navbar-expand-lg px-4 shadow-sm"
        style={{ backgroundColor:'hsl(59, 65%,68%)' }}
      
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
     <div className="container py-5">
  <h3 className="text-center fw-bold text-warning mb-4">
    💎 Jewelry Collection
  </h3>

  <div className="row justify-content-center g-4">

    {/* Product 1 */}
    <div className="col-6 col-md-3" data-aos="flip-right">
      <div className="card h-100 border-0 shadow-sm text-center p-3">
        <img src={image10} className="img-fluid rounded mb-2" alt="Gold Necklace" />
        <h6 className="fw-bold">Gold Necklace</h6>
        <p className="small text-muted">
          Elegant 22K gold necklace crafted for special occasions.
        </p>
      </div>
    </div>

    {/* Product 2 */}
    <div className="col-6 col-md-3" data-aos="flip-right">
      <div className="card h-100 border-0 shadow-sm text-center p-3">
        <img src={image11} className="img-fluid rounded mb-2" alt="Diamond Ring" />
        <h6 className="fw-bold">Diamond Ring</h6>
        <p className="small text-muted">
          Sparkling diamond ring designed with luxury and elegance.
        </p>
      </div>
    </div>

    {/* Product 3 */}
    <div className="col-6 col-md-3" data-aos="flip-right">
      <div className="card h-100 border-0 shadow-sm text-center p-3">
        <img src={image12} className="img-fluid rounded mb-2" alt="Gold Bracelet" />
        <h6 className="fw-bold">Gold Bracelet</h6>
        <p className="small text-muted">
          Stylish gold bracelet perfect for daily wear.
        </p>
      </div>
    </div>

    {/* Product 4 */}
    <div className="col-6 col-md-3" data-aos="flip-right">
      <div className="card h-100 border-0 shadow-sm text-center p-3">
        <img src={image13} className="img-fluid rounded mb-2" alt="Pearl Earrings" />
        <h6 className="fw-bold">Pearl Earrings</h6>
        <p className="small text-muted">
          Classic pearl earrings with a timeless elegant design.
        </p>
      </div>
    </div>

  </div>

  {/* Second Row – More Products */}
  <div className="row justify-content-center g-4 mt-2">

    <div className="col-6 col-md-3">
      <div className="card h-100 border-0 shadow-sm text-center p-3">
        <img src={image14} className="img-fluid rounded mb-2" alt="Wedding Necklace Set" />
        <h6 className="fw-bold">Wedding Necklace Set</h6>
        <p className="small text-muted">
          Traditional bridal necklace set with intricate design.
        </p>
      </div>
    </div>

    <div className="col-6 col-md-3">
      <div className="card h-100 border-0 shadow-sm text-center p-3">
        <img src={image15} className="img-fluid rounded mb-2" alt="Diamond Pendant" />
        <h6 className="fw-bold">Diamond Pendant</h6>
        <p className="small text-muted">
          Elegant diamond pendant perfect for every outfit.
        </p>
      </div>
    </div>

    <div className="col-6 col-md-3">
      <div className="card h-100 border-0 shadow-sm text-center p-3">
        <img src={image16} className="img-fluid rounded mb-2" alt="Gold Bangles" />
        <h6 className="fw-bold">Gold Bangles</h6>
        <p className="small text-muted">
          Beautiful gold bangles crafted with modern style.
        </p>
      </div>
    </div>

    <div className="col-6 col-md-3">
      <div className="card h-100 border-0 shadow-sm text-center p-3">
        <img src={image17} className="img-fluid rounded mb-2" alt="Gemstone Ring" />
        <h6 className="fw-bold">Gemstone Ring</h6>
        <p className="small text-muted">
          Premium gemstone ring with unique sparkle.
        </p>
      </div>
    </div>

  </div>
</div>

<div className="container py-5">

  <h3 className="text-center fw-bold text-warning mb-3">
    ✨ Latest Jewelry Designs
  </h3>

  <p className="text-center text-muted mb-5">
    Explore our newest handcrafted jewelry pieces that bring elegance,
    beauty, and timeless style to your collection.
  </p>

  <div className="row g-4">

    {/* Item 1 */}
    <div className="col-6 col-md-3">
      <div className="card border-0 shadow-sm text-center p-3">
        <img src={image18} className="img-fluid rounded mb-2" alt="Rose Gold Ring"/>
        <h6 className="fw-bold">Rose Gold Ring</h6>
        <p className="small text-muted">
          Modern rose gold ring with a delicate finish.
        </p>
      </div>
    </div>

    {/* Item 2 */}
    <div className="col-6 col-md-3">
      <div className="card border-0 shadow-sm text-center p-3">
        <img src={image19} className="img-fluid rounded mb-2" alt="Pearl Necklace"/>
        <h6 className="fw-bold">Pearl Necklace</h6>
        <p className="small text-muted">
          Elegant pearl necklace perfect for special occasions.
        </p>
      </div>
    </div>

    {/* Item 3 */}
    <div className="col-6 col-md-3">
      <div className="card border-0 shadow-sm text-center p-3">
        <img src={image20} className="img-fluid rounded mb-2" alt="Diamond Stud Earrings"/>
        <h6 className="fw-bold">Diamond Stud Earrings</h6>
        <p className="small text-muted">
          Sparkling diamond studs with timeless elegance.
        </p>
      </div>
    </div>

    {/* Item 4 */}
    <div className="col-6 col-md-3">
      <div className="card border-0 shadow-sm text-center p-3">
        <img src={image21} className="img-fluid rounded mb-2" alt="Gold Pendant"/>
        <h6 className="fw-bold">Gold Pendant</h6>
        <p className="small text-muted">
          Stylish gold pendant designed for everyday wear.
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

export default product;