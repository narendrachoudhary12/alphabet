import React from 'react';
import './Footer.css';
import { IoIosArrowRoundForward } from 'react-icons/io';
import { IoLocationOutline } from 'react-icons/io5';
function Footer() {
  return (
    <>
      <footer className="footer">
        <div className="second-footer">
          <div >
            <div className="row g-0">
              <div className="col-xl-4 col-lg-6 col-md-6">
                <div className="footer-widget-box first-child">
                  <h3 className="widget-title-h3">Subscribe now!</h3>
                  <div className="form-block">
                    <div className="widget-form">
                      <form
                        id="subscribe-form"
                        className="newsletter-form"
                        method="post"
                        action="#"
                        data-mailchimp="true"
                      >
                        <div
                          className="mailchimp-inputbox"
                        >
                          <p className="mb-0">
                            <input
                              type="email"
                              name="email"
                              placeholder="Your email"
                              required
                            />
                          </p>
                          <button className="submit" type="submit">
                            Send Now <IoIosArrowRoundForward className="submiticon" />
                          </button>
                        </div>
                      </form>
                    </div>
                  </div>
                  <h3 className="widget-title-h3">Our location:</h3>
                  <div className="prt-iconbox">
                    <div className="footer-icon">
                      <div className="footer-icon-box">
                        <a href="https://g.co/kgs/7B8riNt"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="footer-icon-link">
                          <IoLocationOutline />
                        </a>
                      </div>
                      <div className="footer-box-content">
                        <p className="mb-0">
                          Golapbag, Grand Trunk Rd, Khagragorh, Bardhaman, West Bengal 713104
                        </p>
                      </div>
                    </div>
                    <div className="footer-icon">
                      <div className="footer-icon-box">
                        <a
                          href="https://g.co/kgs/HVsJT5R "
                          target="_blank"
                          rel="noopener noreferrer"
                          className="footer-icon-link">
                          <IoLocationOutline />
                        </a>
                      </div>
                      <div className="footer-box-content">
                        <p className="mb-0">
                          2nd Floor, 34, Biplabi Anukul Chandra St, Chandni Chawk, Bowbazar, Kolkata, West Bengal 700072
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="footer-social-links-wrapper">
                    <ul className="footer-social-icons">
                      <li className="footer-social-icons-item">
                        <a
                          href="http://www.facebook.com/alphabettechnologyservices"
                          target="_blank"
                          rel="noreferrer"
                          className="footer-social-icons-link"
                        >
                          Facebook
                        </a>
                      </li>
                      <li className="footer-social-icons-item">
                        <a
                          href="http://www.instagram.com/alphabettechnologyservices"
                          target="_blank"
                          rel="noreferrer"
                          className="footer-social-icons-link"
                        >
                          Instagram
                        </a>
                      </li>
                      <li className="footer-social-icons-item">
                        <a
                          href="https://api.whatsapp.com/send/?phone=918967078087 "
                          target="_blank"
                          rel="noreferrer"
                          className="footer-social-icons-link"
                        >
                          WhatsApp
                        </a>
                      </li>
                    </ul>
                    <ul className="footer-social-iconssecond">
                      <li className="footer-social-icons-item">
                        <a
                          href="http://www.facebook.com/alphabettechnologyservices"
                          target="_blank"
                          rel="noreferrer"
                          className="footer-social-icons-link"
                        >
                          Linkedin
                        </a>
                      </li>
                      <li className="footer-social-icons-item">
                        <a
                          href="http://www.instagram.com/alphabettechnologyservices"
                          target="_blank"
                          rel="noreferrer"
                          className="footer-social-icons-link"
                        >
                          Twitter
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="col-xl-4 col-lg-6 col-md-6">
                <div className="footer-widget-box">
                  <h3 className="widget-title-h3">Quick Links</h3>
                  <div className="footer-menu-links">
                    <ul className="footer-menu-list">
                      {[
                        "Make Appointment",
                        "Free Consultation",
                        "Department",
                        "About Company",
                        "Our Case Studies",
                        "Free Consultation",
                        "Meet Our Experts",
                        "Business Growth",
                        "IT Management",
                        "Software Dev",
                        "Our Case Studies",
                      ].map((link, index) => (
                        <li
                          key={index}
                          className={`footer-menu-item`}
                        >
                          {link}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="col-xl-4 col-lg-6 col-md-6">
                <div className="footer-widget-box last-child">
                  <div>
                    <div>
                      <div >
                        <p className="prt-numbertext-p">Our phone number</p>
                        <h3 className="prt-numbertext-h3">
                          <a
                            href="tel:+123456789"
                            className="prt-numbertext-link"
                          >
                           8967078087 | 9732531277
                          </a>
                        </h3>
                      </div>
                    </div>
                  </div>

                  <div className="prt-horizontal_septwo prt-horizontal_sep"></div>

                  <div className="widget_nav_menu">
                    <div className="textwidget-widget-text">
                      <div className="prt-numbertext">
                        <p className="prt-numbertext-p">Our email address</p>
                        <h3 className="prt-numbertext-h3">
                          <a
                            href="mailto:contact@alphabetats.com"
                            className="prt-numbertext-link"
                          >
                            contact@alphabetats.com
                          </a>
                        </h3>
                      </div>
                    </div>
                  </div>

                  <div className="prt-horizontal_septwo prt-horizontal_sep"></div>

                  <div className="widget_nav_menu">
                    <div className="textwidget-widget-text">
                      <div className="prt-numbertext">
                        <p className="prt-numbertext-p">
                          Copyright © 2023{" "}
                          <a
                            href="index.html"
                            className="prt-numbertext-p-link"
                          >
                            Altech Advanced
                          </a>{" "}
                          Template
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </footer>
    </>
  )
}

export default Footer