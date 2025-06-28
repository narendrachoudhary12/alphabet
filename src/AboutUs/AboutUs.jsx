import React from 'react';
import { Link } from 'react-router-dom';
import { MdKeyboardArrowRight } from 'react-icons/md';
import BrandSlider from '../components/BrandSlider/BrandSlider';
import Testimonials from '../components/Testimonials/Testimonials';
import AboutBusiness from '../components/AboutBusiness/AboutBusiness';
import AwardsSection from '../components/AwardsSection/AwardsSection';
import TabSection from '../components/TabSection/TabSection';

function AboutUs() {
  return (
    <>
    <div className="contactus-page-title-row">
      <div className="contactus-page-title-row-inner">
        <div>
          <div className="row">
            <div className="col-lg-12">
              <div>
                <div className="page-title-heading">
                  <h2 className="contactus-page-title-heading-title">About Us</h2>
                </div>
                <div className="contactus-breadcrumb-wrapper">
                  <span>
                    <Link className="contactus-breadcrumb-wrapper-home" title="Homepage" to="/">Home</Link>
                  </span>
                  <MdKeyboardArrowRight />
                  <span className="action">About Us</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* <div className="bg-page-title-overlay"></div> */}
      </div>
    </div>
    <AboutBusiness/>
    <AwardsSection/>
    <Testimonials/>
    <TabSection/>
    <BrandSlider/>
    </>
  )
}

export default AboutUs;