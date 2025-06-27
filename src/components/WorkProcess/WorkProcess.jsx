import React from "react";
import "./WorkProcess.css";
const WorkProcess = () => {
  return (
    <>
    <section className="step-section">
      <div className="container">
        <div className="row">
          <div className="col-xl-7 col-lg-7 col-md-12 col-sm-12">
            <div className="section-title style2">
              <div className="title-header section-sm">
                <h2 className="title-headerh2">Our work</h2>
                <h2 className="title-headerh2Process">process</h2>
              </div>
            </div>
          </div>

          <div className="col-xl-5 col-lg-5 col-md-12 col-sm-12">
            <div className="process-desc">
              <p className="desc-text">
                Well aware of the existing mobile app market trends to keep tabs on the evolving trend of the industry, to developing high-grade app and manage quality at the top positions standard.
              </p>
              <div className="mt-35 res-991-mt-15">
                <a
                  className="prt-btn prt-btn-size-md prt-btn-shape-round prt-btn-style-fill prt-btn-color-gradiant"
                  href="services.html"
                >
                  Learning Working Process
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Step Sections */}
        <div
          className="row aos-init aos-animate"
        >
          {/* Step 1 */}
          <div className="col-lg-12">
            <div className="prt-horizontal_sep mt-85 mb-40 res-991-mt-40"></div>
            <div className="prt-processbox-wrapper">
              <div className="row">
                <div className="col-lg-3">
                  <div className="prt-box-content">
                    <div className="prt-hovertext1">
                      <div className="process-num">
                        <div className="numbers">Step 1</div>
                      </div>
                    </div>
                    <div className="prt-hovertext2">
                      <div className="process-num">
                        <div className="numbers">Step 1</div>
                      </div>
                    </div>
                    <div className="prt-box-content-title res-991-pt-0">
                      <h3 className="prt-box-title-h3">Create</h3>
                      <p>Web designing in a powerful way of just not a profession, hony. We have a tendency to beve.</p>
                    </div>
                  </div>
                </div>

                <div className="col-lg-9">
                  <div className="prt-box-image res-991-mt-15">
                    <img
                      width="965"
                      height="240"
                      className="proces-img img-fluid"
                      src="/assets/images/service-01.png"
                      loading="lazy"
                      alt="Step 1"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Step 2 */}
          <div className="col-lg-12">
            <div className="prt-horizontal_sep mt-25 mb-40"></div>
            <div className="prt-processbox-wrapper">
              <div className="row">
                <div className="col-lg-9">
                  <div className="prt-box-image">
                    <img
                      width="965"
                      height="240"
                      className="proces-img img-fluid"
                      src="/assets/images/service-05.jpg"
                      loading="lazy"
                      alt="Step 2"
                    />
                  </div>
                </div>
                <div className="col-lg-3">
                  <div className="prt-box-content res-991-mt-15">
                    <div className="prt-hovertext1">
                      <div className="process-num">
                        <div className="numbers">Step 2</div>
                      </div>
                    </div>
                    <div className="prt-hovertext2">
                      <div className="process-num">
                        <div className="numbers">Step 2</div>
                      </div>
                    </div>
                    <div className="prt-box-content-title res-991-pt-0">
                      <h3 className="prt-box-title-h3">Engage</h3>
                      <p>Web designing in a powerful way of just not a profession, hony. We have a tendency to beve.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Step 3 */}
          <div className="col-lg-12">
            <div className="prt-horizontal_sep mt-25 mb-40 res-991-mt-0 res-991-mb-35"></div>
            <div className="prt-processbox-wrapper">
              <div className="row">
                <div className="col-lg-3">
                  <div className="prt-box-content">
                    <div className="prt-hovertext1">
                      <div className="process-num">
                        <div className="numbers">Step 3</div>
                      </div>
                    </div>
                    <div className="prt-hovertext2">
                      <div className="process-num">
                        <div className="numbers">Step 3</div>
                      </div>
                    </div>
                    <div className="prt-box-content-title res-991-pt-0">
                      <h3 className="prt-box-title-h3">Analyze</h3>
                      <p>Web designing in a powerful way of just not a profession, hony. We have a tendency to beve.</p>
                    </div>
                  </div>
                </div>

                <div className="col-lg-9">
                  <div className="prt-box-image res-991-mt-15">
                    <img
                      width="965"
                      height="240"
                      className="proces-img img-fluid"
                      src="/assets/images/service-03.jpg"
                      loading="lazy"
                      alt="Step 3"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>

    </>
  );
};

export default WorkProcess;
