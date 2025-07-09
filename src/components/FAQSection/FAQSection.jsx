import React, { useState } from "react";
import { Link } from "react-router-dom";
import './FAQSection.css';
import { FaPlus, FaMinus } from "react-icons/fa";

export default function FAQSection() {
    const [activeIndex, setActiveIndex] = useState(null);

    const toggleData = [
        {
            title: "01.  What types of computer hardware do you supply and support?",
            content:
                "We provide desktops, laptops, servers, storage devices, SSDs/HDDs, SMPS, motherboards, RAM, and peripherals from trusted brands like Dell, HP, Intel, WD, and more.",
        },
        {
            title: "02. Do you offer hardware AMC (Annual Maintenance Contract)?",
            content:
                "Yes, we offer customized AMC packages for businesses, covering desktops, printers, servers, and networking equipment with regular maintenance and on-call support.",
        },
        {
            title: "03. What networking services do you offer?",
            content:
                "We provide complete networking solutions including structured cabling, router/switch configuration, firewall setup, access points, LAN/WAN deployment, and enterprise network design.",
        },
        {
            title: "04. Do you set up Wi-Fi networks for offices or homes?",
            content:
                "Yes, we design and install secured and scalable wireless networks for both commercial and residential clients using the latest routers and access points.",
        },
        {
            title: "05. Can you help with slow or unstable network issues?",
            content:
                "Absolutely. Our team diagnoses performance bottlenecks, optimizes your network, and ensures stable connectivity through proper configuration and upgrades.",
        },
         {
            title: "06. What types of CCTV cameras do you offer?",
            content:
                "We supply and install HD, IP, PTZ, dome, bullet, and night vision cameras from brands like CP Plus, Hikvision, and Dahua tailored to your surveillance needs.",
        },
         {
            title: "07. Do you provide remote monitoring setup?",
            content:
                "Yes, we enable mobile and remote monitoring via mobile apps or web browsers so you can view your CCTV footage from anywhere.",
        },
         {
            title: "08. What’s the difference between analog and IP cameras?",
            content:
                "Analog cameras are budget-friendly and use coaxial cables, while IP cameras offer higher resolution, remote access, and advanced features like motion detection and recording over networks.",
        },
         {
            title: "09. How long is CCTV footage stored?",
            content:
                "Storage depends on your hard disk size and recording quality. Typically, a 1TB HDD stores about 15-20 days of continuous recording from 4 cameras at standard quality.",
        },
         {
            title: "10. Do you offer installation and maintenance?",
            content:
                "Yes, we offer end-to-end services including CCTV installation, setup, maintenance, upgrades, and technical support.",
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
                                   We specialize in IT sales and services, call centre setup, enterprise networking, and server infrastructure. For us, it's not just about providing products — it's about delivering complete, reliable, and scalable technology solutions. We believe in building long-term partnerships through quality service, expert support, and a deep understanding of our clients' needs.
                                </p>
                            </div>
                            <div>
                                <h3 className="contact-heading-h3">Social media</h3>
                                <ul className="social-icons map-links">
                                    <li><a href="https://www.facebook.com/prt.333/" target="_blank" rel="noreferrer">Facebook</a></li>
                                    <li><a href="https://twitter.com/PreyanTechnosys" target="_blank" rel="noreferrer">Twitter</a></li>
                                    <li><a href="https://www.instagram.com/preyan_technosys/" target="_blank" rel="noreferrer">Instagram</a></li>
                                     <li><a href="https://www.instagram.com/preyan_technosys/" target="_blank" rel="noreferrer">LinkedIn</a></li>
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
                    Golapbag, Grand Trunk Rd, Khagragorh, Bardhaman, West Bengal 713104
                  </p>
                  <ul className="map-list">
                    <li className="map-list-li">
                      E-mail :{" "}
                      <Link className="prt-maplink">
                        contact@alphabetats.com
                      </Link>
                    </li>
                    <li className="map-list-li">
                      Phone number :{" "}
                      <Link  className="prt-maplink">
                        8967078087 | 9732531277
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
