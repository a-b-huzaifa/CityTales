import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.png';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container container">
        <div className="footer-grid">
          {/* Brand Info */}
          <div className="footer-brand">
            <Link to="/" aria-label="CityTales Home">
              <img src={logo} alt="CityTales wordmark logo" className="footer-logo" />
            </Link>
            <p className="footer-tagline body-md">
              Every street has a story. Authentically curated self-guided walks and narratives.
            </p>
          </div>

          {/* Quick Links */}
          <div className="footer-links-col">
            <h4 className="footer-heading label-md">Explore</h4>
            <ul className="footer-links-list">
              <li><Link to="/" className="footer-link label-sm">Home</Link></li>
              <li><Link to="/tours" className="footer-link label-sm">Tours</Link></li>
              <li><Link to="/about" className="footer-link label-sm">About Us</Link></li>
              <li><Link to="/contact" className="footer-link label-sm">Contact</Link></li>
            </ul>
          </div>

          {/* Contact Details Mock */}
          <div className="footer-links-col">
            <h4 className="footer-heading label-md">Contact</h4>
            <p className="footer-contact-info body-md">
              12 Rue de Rivoli<br />
              75004 Paris, France
            </p>
            <p className="footer-contact-info body-md">
              hello@citytales.travel<br />
              +33 (0) 1 42 77 00 00
            </p>
          </div>

          {/* Social Links */}
          <div className="footer-links-col">
            <h4 className="footer-heading label-md">Follow Us</h4>
            <div className="footer-social-links">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="footer-link label-sm" aria-label="Instagram">
                Instagram
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="footer-link label-sm" aria-label="Twitter">
                Twitter
              </a>
              <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer" className="footer-link label-sm" aria-label="Pinterest">
                Pinterest
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright label-sm">
            &copy; {currentYear} CityTales. All rights reserved by <a href="https://www.linkedin.com/in/abubakarhuzaifa">Abu Bakar Huzaifa</a>. Designed for the discerning traveler.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
