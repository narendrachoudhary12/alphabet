import React from "react";
import { FaQuoteLeft, FaStar } from "react-icons/fa";
import "keen-slider/keen-slider.min.css";
import { useKeenSlider } from "keen-slider/react";
import './Testimonials.css';

const testimonials = [
  {
    title: "Flexible template",
    rating: 5,
    text: "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim laborum. Sed ut perspiciatis unde omnis iste...",
    author: "John Amanda",
  },
  {
    title: "Fast Support",
    rating: 5,
    text: "Our team discussed every single detail. Creatives Planet is the most unique template created so far. No complaints!",
    author: "Aenna Bell",
  },
];

export default function Testimonials() {
  return (
    <div className="testimonial-wrapper">
      <div className="testimonial-left">
        <h1 className="testimonial-left-heading">15000+</h1>
        <h2>Happy freelancers & agencies</h2>
        <p>Our satisfied customers have the best words for our templates</p>
      </div>
      <div className="testimonial-cards">
        {testimonials.map((item, index) => (
          <div className="testimonial-card" key={index}>
            <FaQuoteLeft className="quote-icon" />
            <div className="testimonial-card-titlediv">
              <h3 className="testimonial-card-titlediv-heading">{item.title}</h3>
              <div className="stars">
                {Array(item.rating).fill().map((_, i) => (
                  <FaStar key={i} className="star" />
                ))}
              </div>
            </div>
            <p className="testimonial-text">{item.text}</p>
            <strong className="testimonial-author">{item.author}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}
