import React, { useRef, useEffect } from 'react';
import { useKeenSlider } from 'keen-slider/react';
import 'keen-slider/keen-slider.min.css';
import './NewsCarouselSection.css';

const newsItems = [
  {
    date: '16 Feb 2020',
    title: 'Digital Conference Of IT Tech Events In 2019',
    author: 'John Doe',
    img: '/assets/images/service-01.png',
  },
  {
    date: '01 Jan 2020',
    title: 'Where And How To Watch Live Stream...',
    author: 'John Doe',
    img: '/assets/images/service-02.jpg',
  },
  {
    date: '22 Dec 2020',
    title: '5 Easy Ways To Improve Your Web Security',
    author: 'John Doe',
    img: '/assets/images/service-03.jpg',
  },
  {
    date: '22 Dec 2020',
    title: 'Another Security Update',
    author: 'John Doe',
    img: '/assets/images/service-04.png',
  },
];

const NewsCarouselSection = () => {
  const sliderRef = useRef(null); 
  const sliderInstance = useRef(null);

 const [sliderRefCallback] = useKeenSlider({
  loop: true,
  mode: "free-snap",
  animation: {
    duration: 3000, 
    easing: (t) => t,
  },
  slides: {
    perView: 2,
    spacing: 15,
  },
  breakpoints: {
    '(max-width: 768px)': {
      slides: { perView: 1, spacing: 10 },
    },
    '(min-width: 1024px)': {
      slides: { perView: 3, spacing: 20 },
    },
  },
  created(slider) {
    sliderInstance.current = slider;
  }
});


  useEffect(() => {
    const interval = setInterval(() => {
      if (sliderInstance.current) {
        sliderInstance.current.next();
      }
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="newsCarousel_section">
      <section className="stay-updated-section">
      <div className="text-wrapper">
        <h1 className="main-heading">
          <span>Stay up</span><br />
          <span>to date</span>
        </h1>
        <button className="news-btn">Upcoming News!</button>
      </div>
      <p className="side-text">
        Web designing in a powerful way of just not a profession, how in a passion for our Company. We have a to the idea.
      </p>
    </section>
      <div
        ref={(ref) => {
          sliderRef.current = ref;
          sliderRefCallback(ref);
        }}
        className="keen-slider"
      >
        {newsItems.map((item, idx) => (
          <div key={idx} className="keen-slider__slide newsCarousel_card">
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
  );
};

export default NewsCarouselSection;
