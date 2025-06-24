import React from 'react'
import './ServiceSection.css';
function ServiceSection() {
  return (
    <>
     <div className="app-container">
      <div className="bg-static-layer"></div>

      <div className="scrolling-content">
        <div className="heading-section">
          <div className="heading-platform">One Platform</div>
          <div className="heading-main">
            Endless <span className="heading-highlight">oportunities</span>
          </div>
        </div>

        <div className="services-grid">
          <div className="service-button unique-consultancy">
            IT consultancy
            <img
              src="/assets/images/service-02.jpg"
              className="hover-image"
              alt="Consultancy"
            />
          </div>

          <div className="service-button unique-design">
            Product design
            <img
              src="/assets/images/service-02.jpg"
              className="hover-image"
              alt="Design"
            />
          </div>
        </div>
      </div>
    </div>
    </>
  )
}

export default ServiceSection