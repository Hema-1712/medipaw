import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import { Container, Row, Col, Accordion, Card, Button } from "react-bootstrap";

import { BsTelephoneFill, BsEnvelopeFill, BsChatDotsFill } from "react-icons/bs";

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Sup() {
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

  


    <section className="py-5 bg-light" id="help">
      <Container>
        {/* Header */}
        <div className="text-center mb-5" data-aos="fade-down">
          <h2 className="fw-bold text-success">Help & Support</h2>
          <p className="text-muted">
            We’re here to help you with any questions about your orders, prescriptions, or our services.
          </p>
        </div>

        {/* FAQ Section */}
        <Row className="justify-content-center mb-5">
          <Col md={8}>
            <Accordion defaultActiveKey="0" data-aos="fade-up">
              <Accordion.Item eventKey="0">
                <Accordion.Header>How do I place an order?</Accordion.Header>
                <Accordion.Body>
                  Browse our Shop section, select your products, and proceed to checkout.
                  You can pay online or choose cash on delivery (if available).
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item eventKey="1">
                <Accordion.Header>Do I need a prescription?</Accordion.Header>
                <Accordion.Body>
                  Some veterinary medicines require a valid prescription. 
                  You can easily upload your vet’s prescription during checkout.
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item eventKey="2">
                <Accordion.Header>How can I track my order?</Accordion.Header>
                <Accordion.Body>
                  Go to the “Track Order” section and enter your order ID or phone number 
                  to view live delivery status and updates.
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item eventKey="3">
                <Accordion.Header>What if I receive a wrong or damaged item?</Accordion.Header>
                <Accordion.Body>
                  Contact our support team immediately. We’ll arrange a replacement or refund 
                  after verifying your order details.
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item eventKey="4">
                <Accordion.Header>Can I consult a vet through your website?</Accordion.Header>
                <Accordion.Body>
                  Yes! We offer online veterinary consultations. 
                  Book an appointment via our “Services” page to connect with certified veterinarians.
                </Accordion.Body>
              </Accordion.Item>
            </Accordion>
          </Col>
        </Row>

        {/* Support Contact Section */}
        <Row className="g-4 text-center">
          <Col md={4} data-aos="zoom-in">
            <Card className="border-0 shadow-sm p-4 h-100">
              <BsTelephoneFill size={32} className="text-success mb-3" />
              <h6 className="fw-bold text-dark">Call Support</h6>
              <p className="text-muted mb-2">+91 9488748528</p>
              <Button href="tel:+919488748528" variant="success" className="rounded-pill px-3">
                Call Now
              </Button>
            </Card>
          </Col>

          <Col md={4} data-aos="zoom-in" data-aos-delay="100">
            <Card className="border-0 shadow-sm p-4 h-100">
              <BsEnvelopeFill size={32} className="text-success mb-3" />
              <h6 className="fw-bold text-dark">Email Support</h6>
              <p className="text-muted mb-2">support@medipaw.com</p>
              <Button href="mailto:support@vetcurepharmacy.com" variant="outline-success" className="rounded-pill px-3">
                Send Mail
              </Button>
            </Card>
          </Col>

          <Col md={4} data-aos="zoom-in" data-aos-delay="200">
            <Card className="border-0 shadow-sm p-4 h-100">
              <BsChatDotsFill size={32} className="text-success mb-3" />
              <h6 className="fw-bold text-dark">Live Chat</h6>
              <p className="text-muted mb-2">Chat with our support team for instant help.</p>
              <Button variant="success" className="rounded-pill px-3">
                Start Chat
              </Button>
            </Card>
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
  
  export default Sup;
  