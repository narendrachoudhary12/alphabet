import React, { useState } from "react";
import "./TabSection.css"; // Create or adjust styles accordingly
import { GoArrowUpRight } from "react-icons/go";

export default function TabSection() {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = ["Our goals", "Our vision", "Our history"];

  const contents = [
    {
      image: "/assets/images/single-img-14.png",
      title: "Our firm is an expert to creates",
      text: "Well aware of the existing mobile app market trends to keep tabs on the evolving trend of the industry, to developing high-gradequality at the top positions! Web designing in a powerful way of just not a profession, hony. We have a tendency to beve.",
    },
    {
      image: "/assets/images/singleimg-04.jpg",
      title: "Our firm is an expert to creates",
      text: "Well aware of the existing mobile app market trends to keep tabs on the evolving trend of the industry, to developing high-gradequality at the top positions! Web designing in a powerful way of just not a profession, hony. We have a tendency to beve.",
    },
    {
      image: "/assets/images/single-img-14.png",
      title: "Our firm is an expert to creates",
      text: "Well aware of the existing mobile app market trends to keep tabs on the evolving trend of the industry, to developing high-gradequality at the top positions! Web designing in a powerful way of just not a profession, hony. We have a tendency to beve.",
    },
  ];

  const listItems = [
    "Marketing analysis",
    "Superior Integration",
    "Data visualization",
    "Digital experiences",
    "Machine learning",
    "Business intelligence",
    "Team Performance",
  ];

  return (
    <section className=" tab-section">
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
        <div className="row ">
          <div className="col-lg-12">
            <div className="prt-tabs tab-style1">
              <ul className="tabs tabs-menu">
                {tabs.map((tab, i) => (
                  <li
                    key={i}
                    className={`tab ${activeTab === i ? "active" : ""}`}
                    onClick={() => setActiveTab(i)}
                  >
                    <button className="tab-links tab-link-text3">{tab}</button>
                  </li>
                ))}
              </ul>
              <div className="content-tab">
                {contents.map((content, i) => (
                  <div
                    key={i}
                    className={`content-inner ${activeTab === i ? "active" : "d-none"}`}
                  >
                    <div className="content-inner-text">
                      <div className="tabs-style-1-content">
                        <div className="row align-items-center">
                          {i === 1 ? (
                            <>
                              <div className="col-lg-6">
                                <div className="tab-content-2">
                                  <h3 className="tab-content-h3">{content.title}</h3>
                                  <p className="tab-content-para">{content.text}</p>
                                </div>
                                <div className="row">
                                  {[0, 1].map((colIdx) => (
                                    <div key={colIdx} className="col-lg-6 col-md-6 col-sm-6">
                                      <div className={colIdx === 0 ? "list-border-left" : ""}>
                                        <ul className="tab-list">
                                          {listItems
                                            .slice(colIdx * 4, colIdx === 0 ? 4 : 7)
                                            .map((item, idx) => (
                                              <li key={idx} className="tab-list-item">
                                                <GoArrowUpRight />
                                                <div className="tab-list-text">{item}</div>
                                              </li>
                                            ))}
                                        </ul>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                              <div className="col-lg-6">
                                <div className="res-991-mt-20">
                                  <img
                                    src={content.image}
                                    alt="tab-image"
                                    className="img-fluid"
                                    loading="lazy"
                                  />
                                </div>
                              </div>
                            </>
                          ) : (
                            <>
                              <div className="col-lg-6">
                                <img
                                  src={content.image}
                                  alt="tab-image"
                                  className="img-fluid"
                                  loading="lazy"
                                />
                              </div>
                              <div className="col-lg-6">
                                <div className="tab-content-2 res-991-mt-20">
                                  <h3 className="tab-content-h3">{content.title}</h3>
                                  <p className="tab-content-para">{content.text}</p>
                                </div>
                                <div className="row">
                                  {[0, 1].map((colIdx) => (
                                    <div key={colIdx} className="col-lg-6 col-md-6 col-sm-6">
                                      <div className={colIdx === 0 ? "list-border-left" : ""}>
                                        <ul className="tab-list">
                                          {listItems
                                            .slice(colIdx * 4, colIdx === 0 ? 4 : 7)
                                            .map((item, idx) => (
                                              <li key={idx} className="tab-list-item">
                                                <GoArrowUpRight />
                                                <div className="tab-list-text">{item}</div>
                                              </li>
                                            ))}
                                        </ul>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
    </section>
  );
}
