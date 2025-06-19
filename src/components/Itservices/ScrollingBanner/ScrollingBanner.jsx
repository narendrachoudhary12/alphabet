import React from 'react';
import './ScrollingBanner.css';
function ScrollingBanner() {
  return (
   <>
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

export default ScrollingBanner