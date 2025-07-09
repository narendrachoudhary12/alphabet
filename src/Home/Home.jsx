import React from "react";
import { motion } from "framer-motion";
import "./Home.css";
import BizIdeas from "../components/BizIdeas/BizIdeas";
import Itservices from "../components/Itservices/Itservices";
import BrandSlider from "../components/BrandSlider/BrandSlider";
import NewsCarouselSection from "../components/NewsCarouselSection/NewsCarouselSection";
import ServiceSection from "../components/ServiceSection/ServiceSection";
import WorkProcess from "../components/WorkProcess/WorkProcess";
import Testimonials from "../components/Testimonials/Testimonials";
import PopupForm from "../components/PopupForm/PopupForm";

const Home = () => {
    return (
        <>
        <PopupForm/>
            <section className="hero">
                <div className="overlay"></div>
                <div className="hero-content">
                    {/* First Line */}
                    <motion.h1
                        className="hero-line"
                        initial={{ x: -200, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.8 }}
                    >
                        Trusted Hardware
                    </motion.h1>

                    <div className="middle-wrapper">
                        <div className="middle-wrapper-first">
                            <motion.p
                                className="hero-subtitle"
                                initial={{ x: -150, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ duration: 0.7, delay: 1.2 }}
                            >
                                Our vast experience, thought leadership and commitment to digitization invention
                            </motion.p>

                            <div className="lines-wrapper">
                                <motion.div
                                    className="line short-line"
                                    initial={{ x: -150, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    transition={{ duration: 0.5, delay: 1.7 }}
                                ></motion.div>

                                <motion.div
                                    className="line long-line"
                                    initial={{ x: -150, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    transition={{ duration: 0.5, delay: 2.1 }}
                                ></motion.div>
                            </div>
                        </div>
                        <div className="highlighttwotexts">
                            <motion.span
                                className="highlight"
                                initial={{ x: 200, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ duration: 0.8, delay: 0.4 }}
                            >
                                Strong
                            </motion.span>
                            <motion.span
                                className="split-right"
                                initial={{ x: -200, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ duration: 0.8, delay: 0.4 }}
                            >
                                Network
                            </motion.span>
                        </div>
                    </div>

                    {/* Subtitle */}


                    {/* Third Line */}
                    <motion.h1
                        className="hero-line"
                        initial={{ x: -200, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.8 }}
                    >
                        Smart Solutions
                    </motion.h1>
                </div>
                <div className="cta-section">
                    <div className="cta-container">
                        <button className="cta-button">Start Free Trial</button>
                        <p className="cta-text">
                            High degree of the sensitivity and specificity <br />
                            to prescribe recommended actions
                        </p>
                    </div>
                </div>

            </section>
            <div className="bizIdeas_container">
                <div className="bizIdeas_header">
                    <h1>
                        Giving your business <br /> some <span>orginal</span> ideas
                    </h1>
                    <p>
                        We strive to deliver best in-class software solutions that generate
                        best trailing total return for business services across great mission
                        goals generating billion net income
                    </p>
                </div>
               <BizIdeas/>
               
            </div>
            <Itservices/>
            <ServiceSection/>
            <WorkProcess/>
            <Testimonials/>
            <NewsCarouselSection/>
            <BrandSlider/>
        </>

    );
};

export default Home;
