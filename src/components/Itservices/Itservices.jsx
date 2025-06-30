import React from 'react';
import './Itservices.css';
import ScrollingBanner from './ScrollingBanner/ScrollingBanner';
const points = [
  "Seize Opportunities, Spark Growth",
  "Thorough Testing & Quality Assurance",
  "Shared Vision, Shared Success",
  "Innovation that Delivers"
];
function Itservices() {
  return (
    <>
      <div className="itservices_container">
        <div className="itservices_inner">
          <div className="itservices_image">
            <img
              src="/assets/images/service-07.png"
              alt="Team celebration"
            />
          </div>
          <div className="itservices_content">
            <h1>
              We Deal with Every  Aspect <br /> <span>of IT Services</span>
            </h1>
            <p>
              From infrastructure setup to surveillance systems, we provide reliable and cost-effective technology solutions. Our expertise spans across desktops, laptops, servers, CCTV, networking, and IT support—built to boost your business performance.
            </p>

            <div className="itservices_points">
              {points.map((point, idx) => (
                <div key={idx} className="itservices_point">
                  <p>{point}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
     <ScrollingBanner/>
    </>
  )
}

export default Itservices;