import React from "react";
import "./Footer.css";
import Logo from "../../assets/images/Logo.png";
import Logo2 from "../../assets/images/Placeholder Logo.png";

function Footer() {
  return (
    <footer className="footer">
      <p className="footer-tagline">Built by founders, trusted by investors</p>

      <div className="footer-logos">
        <img src={Logo} alt="Webflow" />
        <img src={Logo2} alt="Relume" />
        <img src={Logo} alt="Webflow" />
        <img src={Logo2} alt="Relume" />
        <img src={Logo} alt="Webflow" />
        <img src={Logo2} alt="Relume" />
        <img src={Logo} alt="Webflow" />
        <img src={Logo2} alt="Relume" />
        <img src={Logo} alt="Webflow" />
      </div>

      <div className="footer-content">
        <div className="footer-left">
          <h2 className="footer-logo">Logo</h2>

          <div className="footer-block">
            <h4>Address</h4>
            <p>Level 1, 12 Sample St, Sydney NSW 2000</p>
          </div>

          <div className="footer-block">
            <h4>Contact</h4>
            <p>1800 123 4567</p>
            <p>hello@fundlaunch.com</p>
          </div>

          <div className="footer-socials">
            <span>●</span>
            <span>●</span>
            <span>●</span>
            <span>●</span>
            <span>●</span>
          </div>
        </div>

        <ul className="footer-links">
          <li>Home</li>
          <li>About</li>
          <li>Features</li>
          <li>Contact</li>
          <li>Privacy</li>
        </ul>

        <ul className="footer-links">
          <li>Terms</li>
          <li>Cookies</li>
          <li>Investors</li>
          <li>Blog</li>
          <li>Support</li>
        </ul>
      </div>

      <div className="footer-bottom">
        <p>© 2025 FundLaunch. All rights reserved.</p>
        <div className="footer-bottom-links">
          <span>Privacy policy</span>
          <span>Terms of service</span>
          <span>Cookies settings</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
