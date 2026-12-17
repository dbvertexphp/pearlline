import React from "react";
import { Link } from "react-router-dom";
import "./ServiceBanner.scss";
import serviceBanner from "../../assets/servicePage/1.png";

const ServiceBanner = () => {
  const navyColor = "#001f45";

  return (
    <section className="service-banner-section section-common section-bg">
      <style>{`
        .service-banner-section .service-banner-text h2 {
          color: ${navyColor} !important;
        }

        .service-banner-section .service-banner-text .theme-btn a,
        .service-banner-section .theme-btn a.navy-appointment-btn {
          display: inline-flex !important;
          align-items: center !important;
          justify-content: center !important;
          background: ${navyColor} !important;
          background-color: ${navyColor} !important;
          background-image: none !important;
          color: #ffffff !important;
          border: 2px solid ${navyColor} !important;
          padding: 14px 30px !important;
          border-radius: 8px !important;
          font-weight: 600 !important;
          text-decoration: none !important;
          box-shadow: 0 8px 20px rgba(0, 31, 69, 0.22) !important;
          transition: all 0.3s ease !important;
        }

        .service-banner-section .theme-btn a.navy-appointment-btn::before,
        .service-banner-section .theme-btn a.navy-appointment-btn::after {
          display: none !important;
          content: none !important;
        }

        .service-banner-section .service-banner-text .theme-btn a:hover,
        .service-banner-section .theme-btn a.navy-appointment-btn:hover {
          background: #002f66 !important;
          background-color: #002f66 !important;
          border-color: #002f66 !important;
          color: #ffffff !important;
          transform: translateY(-2px) !important;
          box-shadow: 0 12px 24px rgba(0, 31, 69, 0.32) !important;
        }
      `}</style>

      <div className="d-table">
        <div className="d-table-cell">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-5 col-md-6">
                <div
                  className="service-banner-text"
                  data-aos="fade-up"
                  data-aos-duration="2000">
                  <h2>Root Canals</h2>
                  <p>
                    Root canals have gotten a bad reputation, but us dentists
                    don’t know why! These are the types of treatments that
                    actually make you feel better!
                  </p>
                  <div className="theme-btn">
                    <Link
                      to="/book-appointment"
                      className="navy-appointment-btn"
                      style={{
                        backgroundColor: navyColor,
                        background: navyColor,
                        color: "#ffffff",
                        borderColor: navyColor,
                      }}>
                      Book an appointment
                    </Link>
                  </div>
                </div>
              </div>
              <div className="col-lg-7 col-md-6">
                <div
                  className="service-banner-img"
                  data-aos="fade-up"
                  data-aos-duration="2000">
                  <img src={serviceBanner} alt="service" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceBanner;
