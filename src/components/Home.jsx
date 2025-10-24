import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import { Container, Row, Col, Button, Card } from "react-bootstrap";
import CountUp from "react-countup";

import { FaPaw, FaShippingFast, FaUserMd, FaSmile } from "react-icons/fa";
import hero from "../assets/images/h.jpg"; // your hero banner
import pet from "../assets/images/p.jpg";   // replace with your image
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Home() {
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



    <div>
      {/* HERO SECTION */}
      <section
        className="text-light text-center text-md-start d-flex align-items-center mt-5 mb-5"
        style={{
          background: `url(${hero}) center/cover no-repeat`,
          minHeight: "100vh",
          backgroundAttachment: "fixed",
        }}
      >
        <Container>
          <Row>
            <Col md={6} data-aos="fade-right">
              <h1 className="fw-bold display-5">
                Trusted <span className="text-success">Veterinary Pharmacy</span>
              </h1>
              <p className="lead my-3">
                Delivering genuine veterinary medicines, supplements, and care
                essentials for your beloved pets and farm animals.
              </p>
              <Button variant="success" className="rounded-pill px-4 py-2 me-2">
                Shop Now
              </Button>
              <Button
                variant="outline-light"
                className="rounded-pill px-4 py-2"
              >
                Contact Us
              </Button>
            </Col>
          </Row>
        </Container>
      </section>

      {/* ABOUT PREVIEW */}
      <section className="py-5 bg-light" id="about">
        <Container>
          <Row className="align-items-center">
            <Col md={6} data-aos="fade-right">
              <img
                src={pet}
                alt="About VetCure"
                className="img-fluid rounded-4 shadow-sm"
              />
            </Col>
            <Col md={6} data-aos="fade-left">
              <h2 className="fw-bold text-success mb-3">About VetCure Pharmacy</h2>
              <p className="text-muted">
                We are a certified veterinary pharmacy offering a wide range of
                authentic medicines, supplements, and pet care products.
                Our mission is to make veterinary healthcare accessible,
                affordable, and reliable for all pet owners and animal lovers.
              </p>
              <Button variant="success" className="rounded-pill px-4 mt-3">
                Learn More
              </Button>
            </Col>
          </Row>
        </Container>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="py-5 bg-light" id="services">
        <Container>
          <div className="text-center mb-5" data-aos="fade-down">
            <h2 className="fw-bold text-success">Our Services</h2>
            <p className="text-dark">
              From vet-prescribed medicines to wellness care — we’ve got everything covered.
            </p>
          </div>
          <Row className="g-4">
            {[
              {
                title: "Vet-Approved Medicines",
                text: "Authentic veterinary drugs sourced from trusted brands.",
              },
              {
                title: "Pet Supplements",
                text: "Essential vitamins, minerals, and nutrition for your pets.",
              },
              {
                title: "Online Vet Consultation",
                text: "Book virtual consultations with certified veterinarians.",
              },
            ].map((service, index) => (
              <Col md={4} key={index} data-aos="zoom-in">
                <Card className="border-0 shadow-sm h-100">
                  <Card.Body className="text-center">
                    <h5 className="fw-bold text-dark mb-2">{service.title}</h5>
                    <p className="text-muted">{service.text}</p>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* PRODUCT HIGHLIGHTS */}
      <section className="py-5 bg-light" id="products">
        <Container>
          <div className="text-center mb-5" data-aos="fade-down">
            <h2 className="fw-bold text-success">Featured Products</h2>
            <p className="text-muted">
              Our most trusted and frequently ordered pet healthcare items.
            </p>
          </div>
          <Row className="g-4">
            {[
              { name: "Pet Antibiotics", price: "₹650" },
              { name: "Deworming Tablets", price: "₹300" },
              { name: "Joint Health Supplement", price: "₹850" },
            ].map((product, i) => (
              <Col md={4} key={i} data-aos="fade-up">
                <Card className="border-0 shadow-sm h-100">
                  <Card.Body className="text-center">
                    <h5 className="fw-bold text-dark">{product.name}</h5>
                    <p className="text-success fw-bold mb-3">{product.price}</p>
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

      {/* TESTIMONIALS */}
      <section className="py-5 bg-light" id="testimonials">
        <Container>
          <div className="text-center mb-5" data-aos="fade-down">
            <h2 className="fw-bold text-success">Happy Pet Owners</h2>
          </div>
          <Row className="g-4">
            {[
              {
                name: "Priya Sharma",
                text: "VetCure has been my go-to for all my pet’s medicines. Fast delivery and genuine products!",
              },
              {
                name: "Ravi Nair",
                text: "The vet consultation feature is amazing! I got my dog’s skin issue diagnosed easily.",
              },
              {
                name: "Anita George",
                text: "Affordable, reliable, and caring. Great experience every time.",
              },
            ].map((t, i) => (
              <Col md={4} key={i} data-aos="zoom-in">
                <Card className="border-0 shadow-sm h-100 text-center p-3">
                  <p className="text-muted">“{t.text}”</p>
                  <h6 className="fw-bold text-dark mt-3">— {t.name}</h6>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>


      {/* WHY CHOOSE US */}
      <section className="py-5 bg-light" id="whychooseus">
        <Container>
          <div className="text-center mb-5" data-aos="fade-down">
            <h2 className="fw-bold text-success">Why Choose VetCure Pharmacy?</h2>
            <p className="text-muted">
              Because your pet deserves safe, authentic, and expert veterinary care — every single time.
            </p>
          </div>

          <Row className="g-4">
            {[
              {
                icon: <FaPaw size={40} className="text-success mb-3" />,
                title: "Genuine Medicines",
                text: "We source directly from licensed manufacturers ensuring 100% authenticity.",
              },
              {
                icon: <FaUserMd size={40} className="text-success mb-3" />,
                title: "Vet-Approved Products",
                text: "All our medicines and supplements are recommended by certified veterinarians.",
              },
              {
                icon: <FaShippingFast size={40} className="text-success mb-3" />,
                title: "Fast & Safe Delivery",
                text: "Temperature-controlled, nationwide delivery for all your pet’s needs.",
              },
              {
                icon: <FaSmile size={40} className="text-success mb-3" />,
                title: "Customer Satisfaction",
                text: "Trusted by thousands of happy pet parents across India.",
              },
            ].map((item, index) => (
              <Col md={3} sm={6} key={index} data-aos="zoom-in">
                <Card className="border-0 shadow-sm text-center h-100 p-4">
                  {item.icon}
                  <h6 className="fw-bold text-dark">{item.title}</h6>
                  <p className="text-muted small">{item.text}</p>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* STATS SECTION */}
      <section className="py-5  text-white mb-5">
        <Container>
          <Row className="text-center">
            {[
              { count: 10000, label: "Happy Pet Owners", icon: "🐾" },
              { count: 500, label: "Verified Medicines", icon: "💊" },
              { count: 200, label: "Cities Served", icon: "🚚" },
              { count: 50, label: "Certified Vets", icon: "👩‍⚕️" },
            ].map((stat, index) => (
              <Col md={3} sm={6} key={index} className="mb-4 mb-md-0" data-aos="fade-up">
                <h2 className="fw-bold display-5 text-white">
                  {stat.icon} <CountUp end={stat.count} duration={3} />+
                </h2>
                <p className="mt-2 mb-0">{stat.label}</p>
              </Col>
            ))}
          </Row>
        </Container>
      </section>
   

      {/* CTA BANNER */}
      <section className="py-5 text-center bg-success text-white mb-5">
        <Container>
          <h3 className="fw-bold mb-3">Need Pet Medicines or Advice?</h3>
          <p>Call us today or order online for fast, safe delivery!</p>
          <Button href="tel:+919488748528" variant="light" className="rounded-pill px-4 py-2">
            📞 Call Now
          </Button>
        </Container>
      </section>
    </div>
  
     
  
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
  
  export default Home;
  