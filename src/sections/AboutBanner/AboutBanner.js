import React from "react";
import { Link } from "react-router-dom";
import "./AboutBanner.scss";
import bannerOne from "../../assets/about/banner/banner_1.png";
import bannerTwo from "../../assets/about/banner/banner_2.png";
import pattern from "../../assets/banner/pattern.png";

const AboutBanner = () => {
  const navyColor = "#001f45";

  return (
    <section
      className="about-section"
      data-aos="fade-up"
      data-aos-duration="2000">
      <style>{`
                .about-section .theme-btn a {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    background-color: ${navyColor} !important;
                    color: #ffffff !important;
                    border: 2px solid ${navyColor} !important;
                    padding: 12px 28px;
                    border-radius: 8px;
                    font-weight: 600;
                    text-decoration: none;
                    box-shadow: 0 8px 20px rgba(0, 31, 69, 0.22);
                    transition: all 0.3s ease;
                }

                .about-section .theme-btn a:hover {
                    background-color: #002f66 !important;
                    border-color: #002f66 !important;
                    color: #ffffff !important;
                    transform: translateY(-2px);
                    box-shadow: 0 12px 24px rgba(0, 31, 69, 0.32);
                }
            `}</style>

      <div className="d-table">
        <div className="d-table-cell">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-5">
                <div className="about-banner-text">
                  <h2>About Us</h2>
                  <p>
                    We want you to feel amazing about your oral wellness. Not
                    just twice a year, but every time you take a bite, tell a
                    joke, laugh, or share a kiss.
                  </p>

                  <div className="theme-btn">
                    <Link to="/">Contact Us</Link>
                  </div>
                </div>
              </div>
              <div className="col-lg-7">
                <div className="about-banner-img">
                  <img src={bannerOne} alt="about banner" />
                  <img src={bannerTwo} alt="about banner two" />
                  <img
                    className="pattern"
                    src={pattern}
                    alt="about banner two"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutBanner;
