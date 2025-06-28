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
                          Send Now <IoIosArrowRoundForward  className="submiticon"/>
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
                <h3 className="widget-title-h3">Our location:</h3>
                <div className="prt-iconbox">
                  <div className="footer-icon">
                    <div className="footer-icon-box">
                      <span className="footer-icon-link">
                        <IoLocationOutline />
                      </span>
                    </div>
                    <div className="footer-box-content">
                      <p className="mb-0">
                        Schweizer Skischule lohnerhubels Mtrasse 95 CH-3123
                        Belp
                      </p>
                    </div>
                  </div>
                </div>
                <div className="footer-social-links-wrapper">
                  <ul className="footer-social-icons">
                    <li className="footer-social-icons-item">
                      <a
                        href="https://www.facebook.com/prt.333/"
                        target="_blank"
                        rel="noreferrer"
                        className="footer-social-icons-link"
                      >
                        Facebook
                      </a>
                    </li>
                    <li className="footer-social-icons-item">
                      <a
                        href="https://twitter.com/PreyanTechnosys"
                        target="_blank"
                        rel="noreferrer"
                        className="footer-social-icons-link"
                      >
                        Twitter
                      </a>
                    </li>
                    <li className="footer-social-icons-item">
                      <a
                        href="https://www.instagram.com/preyan_technosys/"
                        target="_blank"
                        rel="noreferrer"
                        className="footer-social-icons-link"
                      >
                        Instagram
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
                          +1800 123 456789 99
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
                          href="mailto:contact@company.com"
                          className="prt-numbertext-link"
                        >
                          altech123@gmail.com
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