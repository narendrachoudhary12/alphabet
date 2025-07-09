import React from "react";
import './ContactSection.css';
import { Link } from "react-router-dom";
export default function ContactSection() {
  return (
    <section className="contactsection-row">
      <div className="row g-0">
        {/* Left Column - Form */}
        <div className="col-lg-6">
          <div className="contactus-page-title-row">
            <div className="layer-content map-contect-form">
              <div className="section-title">
                <div className="title-header">
                  <h2 className="contact-section-title">
                    Web designing in a powerful way of just not a profession,
                    however
                  </h2>
                </div>
              </div>

              <form
                className="query_form wrap-form position-relative"
              >
                <div className="row">
                  <div className="col-md-12">
                    <label>
                      <span className="text-input">
                        <input
                          name="name"
                          type="text"
                          placeholder="Name"
                          required
                        />
                      </span>
                    </label>
                  </div>

                  <div className="col-md-12">
                    <label>
                      <span className="text-input">
                        <input
                          name="email"
                          type="text"
                          placeholder="Email"
                          required
                        />
                      </span>
                    </label>
                  </div>

                  <div className="col-md-12">
                    <label>
                      <span className="text-input">
                        <input
                          name="phone"
                          type="text"
                          placeholder="Phone"
                          required
                        />
                      </span>
                    </label>
                  </div>

                  <div className="col-md-12">
                    <label>
                      <span className="text-input">
                        <textarea
                          name="message"
                          rows="5"
                          placeholder="Your message"
                          required
                        ></textarea>
                      </span>
                    </label>
                  </div>

                  <div className="col-md-12">
                    <label>
                      <span className="contactus-checkbox">
                        <input
                          type="checkbox"
                        />
                        Accept{" "}
                        <Link className="contactus-checkbox-Link">Terms of services</Link> and{" "}
                        <Link className="contactus-checkbox-Link">Privacy Policy.</Link>
                      </span>
                    </label>
                  </div>

                  <div className="col-md-12">
                    <div className="mt-25">
                      <button
                        className="prt-btn prt-btn-size-md prt-btn-shape-round prt-btn-style-fill prt-btn-color-gradiant"
                        type="submit"
                      >
                        Submit Now
                      </button>
                    </div>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Right Column - Contact Info */}
        <div className="col-lg-6">
          <div className="contactus-spacing-8">
            <div className="section-title">
              <div className="title-header">
                <h2 className="contactus-section-title-h2">Get in touch</h2>
              </div>
              <div className="title-desc-contactus">
                <p>
                  We’re here to provide smart, reliable, and scalable IT solutions — from hardware sales and service to call centre setups, enterprise networking, and server infrastructure. Have a question or need a customized solution? Let’s connect and build something that works for your business.
                </p>
              </div>
            </div>

            {/* Address Box 1 */}
            <div className="contact-address-box">
              <div className="address-box-info">
                <h3 className="address-box-heading">ALPHABET TECHNOLOGY SERVICES</h3>
                <div className="contactus-address-box-text">
                  76 KESHABGANJ CHATTY, GOLAPBAG,  <br />
                  BURDWAN, 713104
                </div>
              </div>
              <div className="address-box-map-link">
                <a
                  href="https://g.co/kgs/xXhCMQM"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contactus-address-box-link"
                >
                  View On Map
                </a>
              </div>
            </div>

            {/* Address Box 2 */}
            <div className="contact-address-box last-child">
              <div className="address-box-info">
                <h3 className="address-box-heading">GIGALPHABET PVT LTD</h3>
                <div className="contactus-address-box-text">
                  34 BIPLABI ANUKUL CHANDRA STREET, <br />
                  KOLKATA-700072
                </div>
              </div>
              <div className="address-box-map-link">
                <a
                  href=" https://g.co/kgs/w7u8S3b"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contactus-address-box-link"
                >
                  View On Map
                </a>
              </div>
            </div>

          </div>
        </div>
      </div>

    </section>
  );
}
