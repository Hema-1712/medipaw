import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import { Container, Row, Col, Card } from "react-bootstrap";

import aboutImg from "../assets/images/a.jpg"; // Add your image
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function About() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);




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

  



    <section className="py-5" id="about">
      <Container>
        <Row className="align-items-center">
          {/* Image Section */}
          <Col md={6} data-aos="fade-right">
            <img
              src={aboutImg}
              alt="Veterinary Pharmacy"
              className="img-fluid rounded shadow"
            />
          </Col>

          {/* Content Section */}
          <Col md={6} data-aos="fade-left" className="mt-4 mt-md-0">
            <h2 className="fw-bold text-light mb-3">About Medipaws</h2>
            <p className="text-black">
              At <strong>MEDIPAWS</strong>, we’re passionate about keeping pets healthy,
              happy, and thriving. As a trusted veterinary pharmacy, we provide
              genuine, vet-approved medicines and healthcare products for animals of
              all kinds — from loyal dogs and curious cats to hardworking farm animals.
            </p>
            <p className="text-black">
              Our mission is simple: to make veterinary care
              <strong> accessible, affordable, and reliable </strong> for every pet parent and
              animal caretaker.
            </p>
          </Col>
        </Row>

        {/* Mission and Vision */}
        <Row className="mt-5 text-center">
          <Col md={6} data-aos="zoom-in">
            <Card className="border-0 shadow-sm p-4 h-100">
              <h4 className="text-success fw-bold mb-3">Our Mission</h4>
              <p className="text-muted">
                To empower pet owners and animal lovers with trusted healthcare
                solutions, expert advice, and convenient access to veterinary
                products — ensuring every pet gets the care they deserve.
              </p>
            </Card>
          </Col>

          <Col md={6} data-aos="zoom-in" data-aos-delay="100">
            <Card className="border-0 shadow-sm p-4 h-100">
              <h4 className="text-success fw-bold mb-3">Our Vision</h4>
              <p className="text-muted">
                To become the most trusted veterinary pharmacy brand recognized
                for compassion, quality, and excellence in animal health care.
              </p>
            </Card>
          </Col>
        </Row>

        {/* Why Choose Us */}
        <Row className="mt-5">
          <Col data-aos="fade-up">
            <h3 className="fw-bold text-center text-light mb-4">
              Why Choose Us
            </h3>
            <Row className="text-center">
              {[
                "Vet-Approved Products",
                "Affordable & Transparent Pricing",
                "Easy Prescription Management",
                "Customer Care You Can Rely On",
              ].map((item, index) => (
                <Col md={3} sm={6} key={index} className="mb-4">
                  <Card className="border-0 shadow-sm p-3 h-100">
                    <h6 className="fw-semibold text-dark">{item}</h6>
                  </Card>
                </Col>
              ))}
            </Row>
          </Col>
        </Row>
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
  
  export default About;
  