import React from 'react';
import './Footer.css';
import { FaFacebookF, FaTwitter, FaInstagram, FaLocationArrow } from "react-icons/fa";
function Footer() {
  return (
    <>
    <footer className="footerUI_wrapper">
      <div className="footerUI_container">
        {/* Left Section */}
        <div className="footerUI_col footerUI_subscribe">
          <h3>Subscribe Now!</h3>
          <div className="footerUI_inputWrap">
            <input type="email" placeholder="Your email" />
            <button>SEND NOW ↗</button>
          </div>
          <div className="footerUI_location">
            <h4>Our Location:</h4>
            <div className="footerUI_address">
              <FaLocationArrow className="footerUI_locationIcon" />
              <p>Schweizer Skischule Iohnerhubels<br />Mtrasse 95 CH–3123 Belp</p>
            </div>
          </div>
          <div className="footerUI_social">
            <button>FACEBOOK</button>
            <button>TWITTER</button>
            <button>INSTAGRAM</button>
          </div>
        </div>

        {/* Middle Section */}
        <div className="footerUI_col footerUI_links">
          <h3>Quick Links</h3>
          <div className="footerUI_linkList">
            <div>
              <p>Make Appointment</p>
              <p>Department</p>
              <p>Our Case Studies</p>
              <p>Meet Our Experts</p>
              <p>IT Management</p>
              <p>Our Case Studies</p>
            </div>
            <div>
              <p>Free Consultation</p>
              <p>About Company</p>
              <p>Free Consultation</p>
              <p>Business Growth</p>
              <p>Software Dev</p>
            </div>
          </div>
        </div>

        {/* Right Section */}
        <div className="footerUI_col footerUI_contact">
          <div>
            <p className="footerUI_label">Our phone number</p>
            <p className="footerUI_value">+1800 123 456789 99</p>
          </div>
          <div>
            <p className="footerUI_label">Our email address</p>
            <p className="footerUI_value">altech123@gmail.com</p>
          </div>
        </div>
      </div>

      <div className="footerUI_copyright">
        <p>Copyright © 2023 <span>Altech Advanced</span> Template</p>
      </div>
    </footer>
    </>
  )
}

export default Footer