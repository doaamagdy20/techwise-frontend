import React from 'react';
import { Cpu, Mail, Phone, MapPin } from 'lucide-react';
import 'bootstrap/dist/css/bootstrap.min.css';

const Footer = ({ setCurrentPage }) => {
  return (
    <footer className="bg-dark text-white pt-5">
      <div className="container">
        <div className="row">

          {/* Brand */}
          <div className="col-md-3 mb-4">
            <div className="d-flex align-items-center mb-3">
              <Cpu size={32} className="text-primary me-2" />
              <span className="h5 mb-0 fw-bold">TECHWISE</span>
            </div>
            <p className="text-secondary">
              Intelligent technology decisions for everyone. Make smarter PC choices based on facts.
            </p>
            <div className="d-flex gap-3 mt-3">
              <a href="#" className="text-secondary text-decoration-none">
                <i className="bi bi-facebook"></i>
              </a>
              <a href="#" className="text-secondary text-decoration-none">
                <i className="bi bi-twitter"></i>
              </a>
              <a href="#" className="text-secondary text-decoration-none">
                <i className="bi bi-youtube"></i>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-md-3 mb-4">
            <h5 className="fw-bold mb-3">Quick Links</h5>
            <ul className="list-unstyled text-secondary">
              <li>
                <button 
                  onClick={() => setCurrentPage('about')} 
                  className="btn btn-link text-secondary p-0"
                >
                  About Us
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setCurrentPage('home')} 
                  className="btn btn-link text-secondary p-0"
                >
                  Features
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setCurrentPage('compare')} 
                  className="btn btn-link text-secondary p-0"
                >
                  Compare Devices
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setCurrentPage('recommendations')} 
                  className="btn btn-link text-secondary p-0"
                >
                  Recommendations
                </button>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div className="col-md-3 mb-4">
            <h5 className="fw-bold mb-3">Support</h5>
            <ul className="list-unstyled text-secondary">
              <li>
                <button 
                  onClick={() => setCurrentPage('faq')} 
                  className="btn btn-link text-secondary p-0"
                >
                  Help Center
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setCurrentPage('contact')} 
                  className="btn btn-link text-secondary p-0"
                >
                  Contact Us
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setCurrentPage('faq')} 
                  className="btn btn-link text-secondary p-0"
                >
                  FAQ
                </button>
              </li>
              <li>
                <button 
                  onClick={() => setCurrentPage('chatbot')} 
                  className="btn btn-link text-secondary p-0"
                >
                  Live Chat
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-md-3 mb-4">
            <h5 className="fw-bold mb-3">Contact Info</h5>
            <ul className="list-unstyled text-secondary">
              <li className="d-flex align-items-start mb-2">
                <Mail size={20} className="me-2" />
                <span>support@techwise.com</span>
              </li>
              <li className="d-flex align-items-start mb-2">
                <Phone size={20} className="me-2" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="d-flex align-items-start mb-2">
                <MapPin size={20} className="me-2" />
                <span>123 Tech Street, Silicon Valley, CA 94025</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-top border-secondary mt-4 pt-3 d-flex flex-column flex-md-row justify-content-between align-items-center">
          <div className="text-secondary mb-2 mb-md-0">
            © 2024 TechWise. All rights reserved.
          </div>
          <div className="d-flex gap-3">
            <a href="#" className="text-secondary text-decoration-none">Privacy Policy</a>
            <a href="#" className="text-secondary text-decoration-none">Terms of Service</a>
            <a href="#" className="text-secondary text-decoration-none">Cookie Policy</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
