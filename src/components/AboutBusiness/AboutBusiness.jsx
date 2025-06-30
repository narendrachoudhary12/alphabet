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
   
             Giving Your Business the <br /><span>Power to Perform</span>
            </h1>
            <p>
             We deliver end-to-end IT hardware, networking, and surveillance solutions that ensure seamless operations, secure infrastructure, and long-term efficiency. Our mission is to empower your business with reliable technology that supports your growth—today and tomorrow.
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