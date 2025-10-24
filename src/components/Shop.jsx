import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { Container, Row, Col, Card, Button, Form } from "react-bootstrap";


// Example images
import img1 from "../assets/images/v1.webp";
import img2 from "../assets/images/v2.avif";
import img3 from "../assets/images/v3.avif";
import img4 from "../assets/images/v4.avif";
import img5 from "../assets/images/v5.avif";
import img6 from "../assets/images/v6.avif";
import img7 from "../assets/images/v7.webp";
import img8 from "../assets/images/v8.avif";
import img9 from "../assets/images/v9.avif";
import img10 from "../assets/images/v10.avif";
import img11 from "../assets/images/v11.avif";
import img12 from "../assets/images/v12.avif";


function Shop() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);


 const products = [
    {
      name: "A/C Pet Tablet 10 TAB",
      price: "₹250 / Pack",
      img: img1,
    },
    {
      name: "AC Vet Max 4.5gm Injection",
      price: "₹180 / Bottle",
      img: img2,
    },
    {
      name: "Aceptor Tablet 10 Tab",
      price: "₹320 / 100ml",
      img: img3,
    },
    {
      name: "Advantix Spot On 4ml",
      price: "₹210 / Tube",
      img: img4,
    },
    {
      name: "Advanto Injection",
      price: "₹450 / Jar",
      img: img5,
    },
    {
      name: "Advocate Spot On",
      price: "₹290 / Bottle",
      img: img6,
    },
     {
      name: "Afanil Emulsion 100ML",
      price: "₹290 / Bottle",
      img: img7,
    }, {
      name: "Afoderm Hemp Oral Paste 100ml",
      price: "₹290 / Bottle",
      img: img8,
    }, {
      name: "Aimil Neeri Tablets 30 Tab",
      price: "₹290 / Bottle",
      img: img9,
    }, {
      name: "Algolith 500gm",
      price: "₹290 / Bottle",
      img: img10,
    }, {
      name: "Allgone N Liquid 90ML",
      price: "₹290 / Bottle",
      img: img11,
    }, {
      name: "ALMIZOL SKIN LOTION 100ML",
      price: "₹290 / Bottle",
      img: img12,
    }
  ];

  const [orderId, setOrderId] = useState("");
  const [status, setStatus] = useState(null);

  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  const handleTrack = (e) => {
    e.preventDefault();

    // Simulated order tracking statuses
    const orderStatuses = {
      "VET123": "Order Confirmed",
      "VET456": "Out for Delivery",
      "VET789": "Delivered",
    };

    const foundStatus = orderStatuses[orderId.toUpperCase()];
    setStatus(foundStatus || "Order not found. Please check your Order ID.");
  };
  return (
      <>
        {/* Navbar */}


   <nav
  className="navbar navbar-expand-lg px-4 shadow-sm"
  style={{ backgroundColor: '#003336' }}
  data-aos="fade-right"
>
  <div className="container-fluid">
    {/* Brand Logo + Text */}
    <Link className="navbar-brand text-white fw-bold d-flex align-items-center" to="/">
      <img
        src={icon}
        alt="logo"
        className="img-fluid me-2"
        loading="eager"
        style={{ width: "45px", height: "45px", borderRadius: "8px" }}
      />
        MEDIPAWS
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
          <Link to="/" className="nav-link text-white d-flex align-items-center">Home</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/shop" className="nav-link text-white d-flex align-items-center">Our Product</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/about" className="nav-link text-white d-flex align-items-center">About Us</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/contact" className="nav-link text-white d-flex align-items-center">Get in Touch</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/blog" className="nav-link text-white d-flex align-items-center">Blog</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/sup" className="nav-link text-white d-flex align-items-center">Help & Support</Link>
        </li>
        <li className="nav-item mx-2">
          <Link to="/signin" className="nav-link text-white d-flex align-items-center">Get Started</Link>
        </li>

        {/* Search Bar */}
        <li className="nav-item mx-2 mb-3">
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
          <a href="tel:+919488748528" className="btn btn-success">
            📞 Call Us: +91 9488748528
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

  



 
    <section className="py-5" id="shop">
      <Container>
          <div className="text-center mb-5" data-aos="fade-down">
          <h2 className="fw-bold text-light">Our Veterinary Products</h2>
          <p className="text-black">
            Shop genuine, vet-approved medicines and supplements for your pets and farm animals.
          </p>
        </div>
        <h2 className="fw-bold text-center mb-4 text-light" data-aos="fade-up">
          🐾 Veterinary Products
        </h2>
        <Row className="g-4">
          {products.map((item, index) => (
            <Col lg={4} md={6} key={index} data-aos="fade-up">
              <Card className="h-100 shadow-sm border-0">
                <img
                
                  src={item.img}
                  alt="mediimage" className='img-fluid'
                  style={{ borderRadius:'12px' }}
                />
                <Card.Body>
                  <Card.Title className="fw-bold">{item.name}</Card.Title>
                  <Card.Text className="text-muted">{item.price}</Card.Text>
                  <Button variant="success" className="rounded-pill px-4">
                    Buy Now
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
 



\    <section className="py-5 bg-light" id="track-order">
      <Container>
        <Row className="justify-content-center">
          <Col md={8}>
            <Card className="shadow-sm border-0 p-4" data-aos="fade-up">
              <h2 className="fw-bold text-center text-success mb-4">
                🚚 Track Your Order
              </h2>
              <Form onSubmit={handleTrack}>
                <Form.Group className="mb-3" controlId="orderId">
                  <Form.Label>Enter Your Order ID</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="e.g. VET123"
                    value={orderId}
                    onChange={(e) => setOrderId(e.target.value)}
                    required
                  />
                </Form.Group>
                <div className="text-center">
                  <Button type="submit" variant="success" className="rounded-pill px-4">
                    Track Order
                  </Button>
                </div>
              </Form>

              {status && (
                <div className="mt-4 text-center" data-aos="fade-up">
                  <h5 className="fw-bold text-dark">Status:</h5>
                  <p
                    className={
                      status.includes("not")
                        ? "text-danger fw-semibold"
                        : "text-success fw-semibold"
                    }
                  >
                    {status}
                  </p>
                </div>
              )}
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
 

  {/* 📞 Emergency Support */}
      <section className="py-5 bg-light text-center" id="support">
        <Container>
          <h2 className="fw-bold text-success mb-3" data-aos="fade-up">
            📞 Emergency Support
          </h2>
          <p className="text-muted mb-4">
            For urgent pet health concerns, contact our 24/7 vet support line.
          </p>
          <a href="tel:+911234567890" className="btn btn-danger rounded-pill px-4 py-2">
            Call Now: +91 12345 67890
          </a>
        </Container>
      </section>

      {/* 📰 Newsletter Section */}
      <section className="py-5 text-center bg-light text-white" id="newsletter">
        <Container>
          <h2 className="fw-bold mb-3" data-aos="fade-up">
            📰 Subscribe to Our Newsletter
          </h2>
          <p className="mb-4">Get exclusive offers, vet tips, and pet health updates.</p>
          <form className="d-flex justify-content-center">
            <input
              type="email"
              className="form-control w-50 me-2"
              placeholder="Enter your email"
              required
            />
            <Button variant="light" className="fw-bold px-4">
              Subscribe
            </Button>
          </form>
        </Container>
      </section>
  
    {/* Footer */}
        <footer>
          <div className="footer-content p-4 d-flex justify-content-around flex-wrap"data-aos="slide-right">
            
                             <div className="footer-links">
                              <h4>
                               MEDIPAWS
                              </h4>

              <ul>
                 <li><a href="#">About Us</a></li>
              <li><a href="#" >Careers</a></li>
              <li><a href="#" >Blog</a></li>
              <li><a href="#" >Contact</a></li>

              </ul>
            </div>
               
  
            <div className="footer-links">
              <h3>SHOP</h3>
              <ul>
              <li><a href="#" >All Products</a></li>
              <li><a href="#" >Categories</a></li>
              <li><a href="#" >Track by Order</a></li>
              <li><a href="#" >Quality Check</a></li>

              </ul>
            </div>
  
            <div className="footer-links">
              <h3>SUPPORT</h3>
              <ul>
               <li><a href="#" >Help Center</a></li>
              <li><a href="#" >FAQs</a></li>
              <li><a href="#" >Privacy Policy</a></li>
              <li><a href="#" >Terms & Conditions</a></li>

            </ul>

            </div>

            <div className="footer-links">
              <h4 className="text-white mb-3">Stay Updated</h4>
              <p className="mb-3">     Subscribe for the latest digital assets & offers.</p>
              <form className="d-flex flex-column flex-sm-row gap-2">
                <input type="email" clasName="form-control" placeholder="Enter your email" required />
                <button className="btn btn-danger">Subscribe</button>
              </form>
            </div>
          </div>
         <div className="footer-bottom"data-aos="flip-right">
                       <div className="icons"data-aos="flip-right">
                        <i className="bi bi-facebook"></i>
                        <i className="bi bi-linkedin"></i>
                        <i className="bi bi-pinterest"></i>
                        <i className="bi bi-whatsapp"></i>
                        <i className="bi bi-instagram"></i>
                      </div>
                         <p> Medipaws &copy; 2025 All rights reserved.</p>
                         </div>
        </footer>
      </>
    );
  }
  
  export default Shop;
  