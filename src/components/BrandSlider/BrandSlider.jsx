import React from 'react'
import './BrandSlider.css';
const logos = [
  "/assets/images/client-04.png",
  "/assets/images/client-05.png",
  "/assets/images/client-06.png",
  "/assets/images/client-07.png",
];
function BrandSlider() {
  return (
    <>
    <div className="brandSlider_wrapper">
      <div className="brandSlider_track">
        {[...Array(10)].flatMap((_, i) =>
          logos.map((logo, idx) => (
            <div key={`${i}-${idx}`} className="brandSlider_logo">
              <img src={logo} alt={`logo-${idx}`} />
            </div>
          ))
        )}
      </div>
    </div>
    </>
  )
}

export default BrandSlider