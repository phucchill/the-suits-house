import React from 'react';
import './Footer.css';
import { Facebook, Instagram, LinkedIn } from '@mui/icons-material';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-column">
          <h4>PRODUCT</h4>
          <ul>
            <li><a href="#">Classy</a></li>
            <li><a href="#">Standard</a></li>
            <li><a href="#">Signature</a></li>
            <li><a href="#">Luxury</a></li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>ADDRESS</h4>
          <ul>
            <li><a href="#">Ha Noi City</a></li>
            <li><a href="#">Da Nang City</a></li>
            <li><a href="#">Ho Chi Minh City</a></li>
            <li><a href="#">Can Tho City</a></li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>MTPE SERVICES</h4>
          <ul>
            <li><a href="#">About Us</a></li>
            <li><a href="#">Careers</a></li>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms of Service</a></li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>SOCIAL MEDIA</h4>
          <div className="social-icons">
            <Facebook />
            <Instagram />
            <LinkedIn />
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2026 THE SUITS HOUSE. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;