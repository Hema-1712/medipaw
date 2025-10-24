import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { BsCapsule, BsTruck, BsClipboardCheck, BsChatDots } from "react-icons/bs";

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Blog() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);

 const blogs = [
    {
      title: "5 Essential Tips for Your Pet’s Daily Health",
      desc: "A balanced diet, hydration, exercise, and preventive checkups — learn how small steps can make a big difference in your pet’s well-being.",
      date: "October 15, 2025",
    },
    {
      title: "How to Choose the Right Veterinary Medicine",
      desc: "Confused about pet medications? Here’s a guide on identifying safe, vet-approved drugs for your furry friends.",
      date: "October 12, 2025",
    },
    {
      title: "Understanding Pet Vaccinations",
      desc: "Vaccinations protect your pets from dangerous diseases. Learn the schedule and importance of each core vaccine.",
      date: "October 10, 2025",
    },
  ];


const services = [
    {
      icon: <BsCapsule size={40} className="text-success mb-3" />,
      title: "Vet-Approved Medicines",
      desc: "We supply 100% genuine and certified veterinary medicines, ensuring your pet’s safety and recovery.",
    },
    {
      icon: <BsTruck size={40} className="text-success mb-3" />,
      title: "Fast & Safe Delivery",
      desc: "Get your veterinary medicines delivered quickly and securely right to your doorstep.",
    },
    {
      icon: <BsClipboardCheck size={40} className="text-success mb-3" />,
      title: "Prescription Refills",
      desc: "Easily upload and renew your vet prescriptions with just a few clicks through our online system.",
    },
    {
      icon: <BsChatDots size={40} className="text-success mb-3" />,
      title: "Online Vet Consultation",
      desc: "Consult with licensed veterinarians online for expert guidance on your pet’s health and treatment.",
    },
  ];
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


 
    <section className="py-5 bg-light" id="blog">
      <Container>
        <div className="text-center mb-5" data-aos="fade-down">
          <h2 className="fw-bold text-success">Our Blog</h2>
          <p className="text-muted">
            Stay informed with the latest veterinary tips, pet health news, and expert care advice.
          </p>
        </div>

        <Row className="g-4">
          {blogs.map((item, index) => (
            <Col md={4} key={index} data-aos="zoom-in" data-aos-delay={index * 100}>
              <Card className="border-0 shadow-sm h-100">
                
                <Card.Body>
                  <small className="text-muted">{item.date}</small>
                  <Card.Title className="fw-bold mt-2 text-success">
                    {item.title}
                  </Card.Title>
                  <Card.Text className="text-dark">{item.desc}</Card.Text>
                  <Button variant="outline-success" className="rounded-pill">
                    Read More
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
 

     
  



  

    <section className="py-5 bg-light" id="services">
      <Container>
        <div className="text-center mb-5" data-aos="fade-down">
          <h2 className="fw-bold text-success">Our Services</h2>
          <p className="text-muted">
            Comprehensive care and reliable support for all your veterinary and pet health needs.
          </p>
        </div>

        <Row className="g-4">
          {services.map((service, index) => (
            <Col md={3} sm={6} key={index} data-aos="zoom-in" data-aos-delay={index * 100}>
              <Card className="border-0 shadow-sm text-center p-4 h-100">
                {service.icon}
                <h5 className="fw-bold text-dark mb-2">{service.title}</h5>
                <p className="text-dark">{service.desc}</p>
              </Card>
            </Col>
          ))}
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
  
  export default Blog;
  