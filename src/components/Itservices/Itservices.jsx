import React from 'react';
import './Itservices.css';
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
     <div className="scrollingBanner_wrapper">
      <div className="scrollingBanner_track">
        {[...Array(20)].map((_, i) => (
          <span key={i} className="scrollingBanner_text">
            Established ❄ Intuitive ❄ Digital&nbsp;
          </span>
        ))}
      </div>
    </div>
    </>
  )
}

export default Itservices;