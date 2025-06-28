import React from "react";
import "./AwardsSection.css"; // Optional, for custom styling

export default function AwardsSection() {
    return (
        <section className="awarssection">
            <div className="row">
                {/* Left Column */}
                <div className="col-xl-6 col-lg-6">
                    <div>
                        <div className="prt-col-wrapper-bg-layer prt-bg-layer">
                            <div className="prt-col-wrapper-bg-layer-inner"></div>
                        </div>
                        <div className="layer-content">
                            <div className="position-relatives">
                                <div className="section-title">
                                    <div className="title-header">
                                        <h2 className="awarssection-title-h2">Awards &amp; achievements</h2>
                                    </div>
                                    <div className="title-desc">
                                        <p className="Awardtitle-desc">
                                            Web designing in a powerful way of just not a profession, however in a
                                            passion for our Company. We have a tendency to believe.
                                        </p>
                                    </div>
                                </div>

                                <div className="prt-box-col-wrapper-style1">
                                    {/* Award Item 1 */}
                                    <div className="prt-history-box-content">
                                        <div className="prt-history-box-border"></div>
                                        <div className="prt-history-box-title">
                                            <h3 className="award-history-box-h3">2019 Site of the day</h3>
                                            <p className="award-history-box-para">
                                                Well aware of the existing mobile app market trends to keep tabs on
                                                the evolving trend of the industry.
                                            </p>
                                        </div>
                                    </div>

                                    {/* Award Item 2 */}
                                    <div className="prt-history-box-content">
                                        <div className="prt-history-box-border"></div>
                                        <div className="prt-history-box-title">
                                            <h3 className="award-history-box-h3">2020 Site of the month</h3>
                                            <p className="award-history-box-para">
                                                Well aware of the existing mobile app market trends to keep tabs on
                                                the evolving trend of the industry.
                                            </p>
                                        </div>
                                    </div>

                                    {/* Award Item 3 */}
                                    <div className="prt-history-box-content">
                                        <div className="prt-history-box-border"></div>
                                        <div className="prt-history-box-title">
                                            <h3 className="award-history-box-h3">2021 Site of the year</h3>
                                            <p className="award-history-box-para">
                                                Well aware of the existing mobile app market trends to keep tabs on
                                                the evolving trend of the industry.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column with Image */}
                <div className="col-xl-6 col-lg-6 image-column">
                    <div className="prt-bg prt-col-bgimage-yes col-bg-img-three res-991-mt-20">
                        <div className="prt-col-wrapper-bg-layer prt-bg-layer"></div>
                        <div className="layer-content"></div>
                    </div>
                    <img
                        className="img-fluid prt-equal-height-image w-100 position-relative"
                        src="/assets/images/col-bgimage-3.png"
                        alt="bg"
                    />
                </div>

            </div>
        </section>
    );
}
