import React, { useEffect, useRef, useState } from 'react';
import './NewsCarouselSection.css';

const newsItems = [
  {
    date: '16 Feb 2020',
    title: 'Digital Conference Of IT Tech Events In 2019',
    author: 'John Doe',
    img: '/assets/images/service-01.png'
  },
  {
    date: '01 Jan 2020',
    title: 'Where And How To Watch Live Stream...',
    author: 'John Doe',
    img: '/assets/images/service-02.jpg'
  },
  {
    date: '22 Dec 2020',
    title: '5 Easy Ways To Improve Your Web Security',
    author: 'John Doe',
    img: '/assets/images/service-03.jpg'
  },
  {
    date: '22 Dec 2020',
    title: 'Another Security Update',
    author: 'John Doe',
    img: '/assets/images/service-04.png'
  }
];

const NewsCarouselSection = () => {
  const visibleCount = 3;
  const [index, setIndex] = useState(0);
  const [transitionEnabled, setTransitionEnabled] = useState(true);
  const trackRef = useRef(null);

  const delay = 2000; // 2s interval

  const extendedItems = [...newsItems, ...newsItems.slice(0, visibleCount)];

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex(prev => prev + 1);
    }, delay);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (index === newsItems.length + 1) return; // let reset run first

    setTransitionEnabled(true);

    // if we've reached the cloned slides
    if (index === newsItems.length) {
      // wait for transition to complete, then jump to start
      setTimeout(() => {
        setTransitionEnabled(false);
        setIndex(0);
      }, 500); // match the CSS transition duration
    }
  }, [index]);

  return (
    <div className="newsCarousel_section">
      <div className="newsCarousel_intro">
        <div>
          <h1>
            Stay up <br /> to date
          </h1>
          <button className="newsCarousel_btn">Upcoming News!</button>
        </div>
        <p>
          Web designing in a powerful way of just not a profession, how in a passion
          for our Company. have a to the idea.
        </p>
      </div>

      <div className="newsCarousel_slider">
        <div
          className="newsCarousel_track"
          ref={trackRef}
          style={{
            transform: `translateX(-${(100 / visibleCount) * index}%)`,
            transition: transitionEnabled ? 'transform 0.5s ease-in-out' : 'none',
            width: `${(100 / visibleCount) * extendedItems.length}%`
          }}
        >
          {extendedItems.map((item, idx) => (
            <div key={idx} className="newsCarousel_card">
              <img src={item.img} alt={item.title} />
              <div className="newsCarousel_overlay">
                <span className="newsCarousel_date">{item.date}</span>
                <h3>{item.title}</h3>
                <p>By {item.author}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NewsCarouselSection;
