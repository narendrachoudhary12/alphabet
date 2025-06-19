import React from 'react';
import './Itservices.css';
import ScrollingBanner from './ScrollingBanner/ScrollingBanner';
const points = [
  "Seize opportunities and spark",
  "Comprehensive test approach",
  "Experience to share goals success",
  "Innovate create great solutions."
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
              We deal with the <br /> aspects <span>IT Services</span>
            </h1>
            <p>
              Well aware of the existing mobile app market trends to keep tabs on
              the evolving trend of the industry, to developing high-grade app and
              manage quality at the top positions standard.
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