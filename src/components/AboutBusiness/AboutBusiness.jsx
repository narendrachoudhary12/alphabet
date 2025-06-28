import React from 'react';
import './AboutBusiness.css';
const points = [
  "Design first career page builder.",
  "Comprehensive test approach",
  "Experience to share goals success",
  "Innovate create great solutions."
];
function AboutBusiness() {
  return (
   <>
   <section className='aboutBusines-section'>
     <div className="itservices_container">
        <div className="itservices_inner">
          <div className="itservices_image">
            <img
              src="/assets/images/col-bgimage-2.png"
              alt="Team celebration"
            />
          </div>
          <div className="itservices_content">
            <h1>
   
             Giving your business some<br /><span>orignal ideas</span>
            </h1>
            <p>
             Web designing in a powerful way of just not a profession, however in a passion for our Company. We have a tendency to believe the idea that smart looking.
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
   </section>
   </>
  )
}

export default AboutBusiness