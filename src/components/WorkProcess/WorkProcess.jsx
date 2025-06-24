import React from "react";
import "./WorkProcess.css";
import { motion } from "framer-motion";
const WorkProcess = () => {
  return (
    <>
    <section className="wp-container">
      <div className="wp-inner">
        <div className="wp-left">
          <h1 className="wp-title">Our work<br />process</h1>
        </div>
        <div className="wp-right">
          <p className="wp-description">
            Well aware of the existing mobile app market trends to keep tabs on the evolving
            trend of the industry, to developing high-grade app and manage quality at the top
            positions standards.
          </p>
          <button className="wp-button">Learning Working Process</button>
        </div>
      </div>
    </section>
     <section className="ss-container">
      {/* Step 1 */}
      <motion.div
        className="ss-step ss-step-one"
        whileHover={{ y: -10 }}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="ss-text-block">
          <h4 className="ss-step-label">Step 1</h4>
          <motion.h2
            className="ss-step-heading"
            whileHover={{
              background: "linear-gradient(to right, #00dc9a, #1acdfb)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Create
          </motion.h2>
          <p className="ss-step-desc">
            Web designing in a powerful way of just not a profession, hony. We have a tendency to beve.
          </p>
        </div>
        <div className="ss-img-block ss-img-expand">
          <img
            src="/assets/images/service-02.jpg"
            alt="Step 1"
            className="ss-img"
          />
        </div>
      </motion.div>

      {/* Step 2 */}
      <motion.div
        className="ss-step ss-step-two"
        whileHover={{ y: -10 }}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="ss-img-block ss-img-expand">
          <img
            src="/assets/images/service-02.jpg"
            alt="Step 2"
            className="ss-img"
          />
        </div>
        <div className="ss-text-block">
          <h4 className="ss-step-label">Step 2</h4>
          <motion.h2
            className="ss-step-heading"
            whileHover={{
              background: "linear-gradient(to right, #00dc9a, #1acdfb)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Design
          </motion.h2>
          <p className="ss-step-desc">
            Creativity is what drives us to craft visually stunning and user-centric designs. It’s our thing.
          </p>
        </div>
      </motion.div>
    </section>
    </>
  );
};

export default WorkProcess;
