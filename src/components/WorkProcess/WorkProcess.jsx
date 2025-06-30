import React from "react";
import { motion } from "framer-motion";
import "./WorkProcess.css";

const ProcessBox = ({ step, title, description, image, reverse }) => {
  return (
    <motion.div
      className="prt-processbox-wrapper"
      whileHover="hover"
      initial="rest"
      animate="rest"
    >
      <div className="prt-horizontal_sep"></div>
      <div className="row">
        {!reverse && (
          <div className="col-lg-3">
            <div className="prt-box-content">
              <motion.div
                className="prt-hovertext2"
                variants={{
                  hover: {
                    y: [-2, -10, -2],
                    transition: { duration: 1.5, repeat: Infinity },
                  },
                }}
              >
                <div className="process-num">
                  <div className="numbers">{step}</div>
                </div>
              </motion.div>
              <div className="prt-box-content-title res-991-pt-0">
                <motion.h3
                  className="prt-box-title-h3"
                  style={{ color: "#000" }}
                  variants={{
                    hover: {
                      backgroundImage: "linear-gradient(90deg, #38d870, #05c8f9)",
                      backgroundClip: "text",
                      WebkitBackgroundClip: "text",
                      color: "transparent",
                      WebkitTextFillColor: "transparent",
                    },
                  }}
                >
                  {title}
                </motion.h3>
                <p className="prt-box-title-para">{description}</p>
              </div>
            </div>
          </div>
        )}

        <div className="col-lg-9">
          <motion.div
            className="prt-box"
            variants={{
              hover: { borderRadius: "40px" },
            }}
          >
            <motion.img
              className="proces-img"
              src={image}
              loading="lazy"
              alt={step}
              variants={{
                hover: { borderRadius: "40px" },
                rest: { borderRadius: "125px" },
              }}
            />
          </motion.div>
        </div>

        {reverse && (
          <div className="col-lg-3">
            <div className="prt-box-content">
              <motion.div
                className="prt-hovertext2"
                variants={{
                  hover: {
                    y: [-2, -10, -2],
                    transition: { duration: 1.5, repeat: Infinity },
                  },
                }}
              >
                <div className="process-num">
                  <div className="numbers">{step}</div>
                </div>
              </motion.div>
              <div className="prt-box-content-title res-991-pt-0">
                <motion.h3
                  className="prt-box-title-h3"
                  style={{ color: "#000" }}
                  variants={{
                    hover: {
                      backgroundImage: "linear-gradient(90deg, #38d870, #05c8f9)",
                      backgroundClip: "text",
                      WebkitBackgroundClip: "text",
                      color: "transparent",
                      WebkitTextFillColor: "transparent",
                    },
                  }}
                >
                  {title}
                </motion.h3>
                <p className="prt-box-title-para">{description}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};

const WorkProcess = () => {
  return (
    <section className="step-section">
      <div>
        <div className="row">
          <div className="col-xl-7 col-lg-7 col-md-12 col-sm-12">
            <div className="section-title">
              <div className="title-header section-sm">
                <h2 className="title-headerh2">Our work</h2>
                <h2 className="title-headerh2Process">process</h2>
              </div>
            </div>
          </div>
          <div className="col-xl-5 col-lg-5 col-md-12 col-sm-12">
            <div>
              <p className="desc-text">
               Reliable Execution. Transparent Steps. Proven Results.
              </p>
              <p className="desc-text">
                We follow a streamlined process to ensure seamless delivery of IT hardware, networking, and surveillance solutions. From understanding your needs to providing long-term support, our team ensures everything is done efficiently and professionally — with zero compromise on quality.
              </p>
              <div className="mt-35">
                <a className="prt-btn-color-gradiant" href="/services.jsx">
                  Learning Working Process
                </a>
              </div>
            </div>
          </div>
        </div>

        <ProcessBox
          step="Step 1"
          title="Consult"
          description="Our process starts with understanding your exact needs—whether it’s for office setup, surveillance, or network expansion. We survey, analyze, and advise."
          image="/assets/images/service-01.png"
          reverse={false}
        />

        <ProcessBox
          step="Step 2"
          title="Implement"
          description="From structured cabling to camera installations and system configuration, our certified team handles everything with precision and care."
          image="/assets/images/service-05.jpg"
          reverse={true}
        />

        <ProcessBox
          step="Step 3"
          title="Support"
          description="After installation, we ensure everything runs smoothly with proactive maintenance, on-call support, and AMC options to keep your systems performing."
          image="/assets/images/service-03.jpg"
          reverse={false}
        />
         <ProcessBox
          step="Step 4"
          title="Optimize"
          description="As your needs evolve, we upgrade and scale your systems—adding new devices, improving performance, and securing your infrastructure."
          image="/assets/images/service-08.png"
          reverse={true}
        />
      </div>
    </section>
  );
};

export default WorkProcess;
