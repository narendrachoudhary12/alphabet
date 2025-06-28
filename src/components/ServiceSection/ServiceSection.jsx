import React, { useState } from 'react';
import './ServiceSection.css';
import { motion, AnimatePresence } from 'framer-motion';
const services = [
  {
    id: 'consultancy',
    title: 'IT Consultancy',
    image: '/assets/images/service-02.jpg',
  },
  {
    id: 'design',
    title: 'Product Design',
    image: '/assets/images/service-02.jpg',
  },
];
function ServiceSection() {
  const [hovered, setHovered] = useState(null);
  return (
    <div className="app-container">
      <div className="bg-static-layer"></div>

      <div className="scrolling-content">
        <div className="container">
          <div className="row">
            <div className="col-lg-2 col-md-12">
              <div className="position-relative">
                <h3 className="row-heading-h3 res-991-pt-0">One <br />Platform</h3>
              </div>
            </div>

            <div className="col-lg-10 col-md-12">
              <div className="position-relative section-sm res-991-mt-10">
                <h2 className="row-heading-h2">Endless</h2>
                <h2 className="row-heading-h2 pl-220 res-1199-pl-0 res-991-pl-10">
                  <span className="text-base-skin">Opportunities</span>
                </h2>
              </div>
            </div>
          </div>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <div
              key={service.id}
              className={`service-button unique-${service.id}`}
              onMouseEnter={() => setHovered(service.id)}
              onMouseLeave={() => setHovered(null)}
            >
              {service.title}

              <AnimatePresence>
                {hovered === service.id && (
                  <motion.img
                    key="hover-image"
                    src={service.image}
                    alt={service.title}
                    className="hover-image"
                    initial={{ opacity: 0, y: 100 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 100 }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                  />
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ServiceSection;
