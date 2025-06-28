// WorkProcess.jsx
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
                Well aware of the existing mobile app market trends to keep tabs on the evolving trend of the industry, to developing high-grade app and manage quality at the top positions standard.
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
          title="Create"
          description="Web designing in a powerful way of just not a profession, hony. We have a tendency to beve."
          image="/assets/images/service-01.png"
          reverse={false}
        />

        <ProcessBox
          step="Step 2"
          title="Engage"
          description="Web designing in a powerful way of just not a profession, hony. We have a tendency to beve."
          image="/assets/images/service-05.jpg"
          reverse={true}
        />

        <ProcessBox
          step="Step 3"
          title="Analyze"
          description="Web designing in a powerful way of just not a profession, hony. We have a tendency to beve."
          image="/assets/images/service-03.jpg"
          reverse={false}
        />
      </div>
    </section>
  );
};

export default WorkProcess;
