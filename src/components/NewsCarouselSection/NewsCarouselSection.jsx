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
      <div className="row newsCarousel_section-text">
        <div className="col-xl-8 col-lg-6 col-md-12 col-sm-12">
          <div>
            <div className="section-title">
              <div className="title-header">
                <h2 className="title-headerh2-new">
                  Stay up <span></span>
                </h2>
              </div>
            </div>
          </div>
        </div>
        <div className="col-xl-8 col-lg-9 col-md-12 col-sm-12 showbelow">
          <div className="section-title">
            <div className="title-header">
              <h2 className="title-headerh2New2">to date</h2>
            </div>
          </div>
        </div>

        <div className="col-xl-4 col-lg-6 col-md-12 col-sm-12 blog-sm">
          <div className="process-desc process-desc1">
            <p className="desc-text">
              Web designing in a powerful way of just not a profession, how in a passion for our Company. We have a to the idea.
            </p>
          </div>
        </div>

        <div className="col-xl-4 col-lg-3 col-md-12 col-sm-12">
          <div>
            <a
              className="prt-btn-color-gradiant prt-btn-color-gradiant-positon"
              href="contact-us.jsx"
            >
              Upcoming News!
            </a>
          </div>
        </div>

        <div className="col-xl-8 col-lg-9 col-md-12 col-sm-12 hidebelow">
          <div className="section-title">
            <div className="title-header">
              <h2 className="title-headerh2New2">to date</h2>
            </div>
          </div>
        </div>
      </div>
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
