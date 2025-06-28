import React, { useState } from "react";
import { Link } from "react-router-dom";
import './FAQSection.css';
import { FaPlus, FaMinus } from "react-icons/fa";

export default function FAQSection() {
    const [activeIndex, setActiveIndex] = useState(null);

    const toggleData = [
        {
            title: "01. Curious about how to your own UX strategy?",
            content:
                "Web designing in a powerful way of just not a profession, however for our Company. We have a tendency to believe the idea that smart looking to believe the idea that smart looking.",
        },
        {
            title: "02. Where Could a Career in UX Take You?",
            content:
                "Web designing in a powerful way of just not a profession, however for our Company. We have a tendency to believe the idea that smart looking to believe the idea that smart looking.",
        },
        {
            title: "03. What Is a Problem Statement in UX?",
            content:
                "Web designing in a powerful way of just not a profession, however for our Company. We have a tendency to believe the idea that smart looking to believe the idea that smart looking.",
        },
        {
            title: "04. What are the users are facing?",
            content:
                "Web designing in a powerful way of just not a profession, however for our Company. We have a tendency to believe the idea that smart looking to believe the idea that smart looking.",
        },
        {
            title: "05. What are they trying to?",
            content:
                "Web designing in a powerful way of just not a profession, however for our Company. We have a tendency to believe the idea that smart looking to believe the idea that smart looking.",
        },
    ];

    return (
        <>
        <section className="faq-container">
            <div className="row">
                {/* Left Column */}
                <div className="col-lg-5 col-md-12">
                    <div className="map-accordion-section">
                        <div className="section-title">
                            <div className="title-header">
                                <h2 className="faq-title">Frequently asked questions</h2>
                            </div>
                            <div className="title-desc-faq">
                                <p>
                                    Web designing in a powerful way of just not a profession,
                                    however for our Company. We have a tendency to believe the
                                    idea that smart looking to believe the idea that smart
                                    looking.
                                </p>
                            </div>
                            <div className="mt-15">
                                <h3 className="contact-heading-h3">Social media</h3>
                                <ul className="social-icons map-links">
                                    <li><a href="https://www.facebook.com/prt.333/" target="_blank" rel="noreferrer">Facebook</a></li>
                                    <li><a href="https://twitter.com/PreyanTechnosys" target="_blank" rel="noreferrer">Twitter</a></li>
                                    <li><a href="https://www.instagram.com/preyan_technosys/" target="_blank" rel="noreferrer">Instagram</a></li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column - Accordion */}
                <div className="col-lg-7 col-md-12">
                    <div className="accordion">
                        {toggleData.map((item, index) => {
                            const isActive = index === activeIndex;

                            return (
                                <div
                                    key={index}
                                    className={`toggle faq-block ${isActive ? "open" : ""}`}
                                    style={{ borderBottom: index !== toggleData.length - 1 ? "1px solid #ddd" : "none" }}
                                >
                                    <div
                                        className="faq-toggle-title"
                                        onClick={() => setActiveIndex(index)}
                                        style={{ cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center" }}
                                    >
                                        <span className={`faq-toggle-link ${isActive ? "active" : ""}`}>
                                            {item.title}
                                        </span>
                                        <span className="faq-icon">
                                            {isActive ? <FaMinus /> : <FaPlus />}
                                        </span>
                                    </div>

                                    <div
                                        className="toggle-content"
                                        style={{
                                            maxHeight: isActive ? "300px" : "0",
                                            opacity: isActive ? 1 : 0,
                                            overflow: "hidden",
                                            transition: "max-height 0.4s ease, opacity 0.4s ease",
                                        }}
                                    >
                                        <p style={{ marginTop: "10px",fontSize: "18px"}}>{item.content}</p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
        <section>
        <div className="row">
          <div className="col-lg-12 p-0">
            <div id="google_map" className="google_map">
              <div className="map_container">
                <div id="map">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2483.5404230618797!2d-0.12174774859469174!3d51.5033006187238!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487604b900d26973%3A0x4291f3172409ea92!2slastminute.com%20London%20Eye!5e0!3m2!1sen!2sin!4v1629115262628!5m2!1sen!2sin"
                    height="590"
                    style={{ border: 0, width: "100%" }}
                    allowFullScreen=""
                    loading="lazy"
                    title="Google Map"
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
                </div>
              </div>

              <div className="map-overlay">
                <div className="map-location">
                  <h3 className="map-location-heading">Find us</h3>
                  <p className="map-location-para">
                    Schweizer Skischule lohnerhubels goergam Mtrasse 95 CH-3123
                    Belp
                  </p>
                  <ul className="map-list">
                    <li className="map-list-li">
                      E-mail :{" "}
                      <Link className="prt-maplink">
                        altech123@gmail.com
                      </Link>
                    </li>
                    <li className="map-list-li">
                      Phone number :{" "}
                      <Link  className="prt-maplink">
                        +1800 123 456789 99
                      </Link>
                    </li>
                  </ul>
                </div>

                <div className="prt-map-location">
                  <h3  className="map-location-heading">Business hours</h3>
                  <ul className="map-list">
                    <li className="map-list-li">
                      Mon-Fri : <span   className="prt-maplink">8am to 9pm</span>
                    </li>
                    <li className="map-list-li">
                      Sat : <span   className="prt-maplink">9am to 3pm</span>
                    </li>
                    <li className="map-list-li">
                      Sun : <span   className="prt-maplink">Closed</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
   
    </section>
        </>
        
    );
}
