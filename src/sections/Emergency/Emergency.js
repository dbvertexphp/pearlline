import React from "react";
import "./Emergency.scss";
import SectionTitle from "../../components/SectionTitle/SectionTitle";
import EmergencyImg from "../../assets/emergency.png";
import { Link } from "react-router-dom";

const Emergency = () => {
  const navyColor = "#001f3f";
  const navyHoverColor = "#003366";

  return (
    <section
      className="emergency-section"
      data-aos="fade-up"
      data-aos-duration="2000">
      <style>{`
                .emergency-section .section-title span,
                .emergency-section .section-title p:first-child,
                .emergency-section .sub-title {
                    color: ${navyColor} !important;
                }

                .emergency-section .theme-btn a {
                    display: inline-block;
                    background-color: ${navyColor} !important;
                    color: #ffffff !important;
                    padding: 14px 24px;
                    border-radius: 8px;
                    text-decoration: none;
                    font-weight: 600;
                    box-shadow: 0 10px 22px rgba(0, 31, 63, 0.22);
                    transition: background-color 0.25s ease, transform 0.25s ease, box-shadow 0.25s ease;
                }

                .emergency-section .theme-btn a:hover {
                    background-color: ${navyHoverColor} !important;
                    transform: translateY(-2px);
                    box-shadow: 0 14px 26px rgba(0, 31, 63, 0.32);
                }
            `}</style>

      <div className="container-fluid">
        <div className="row align-items-center">
          <div className="col-lg-6 col-md-6">
            <div className="emergency-img">
              <img src={EmergencyImg} alt="Emergency" />
            </div>
          </div>
          <div className="col-lg-6 col-md-6">
            <div className="emergency-text">
              <SectionTitle
                subTitle={
                  <span style={{ color: navyColor, fontWeight: 700 }}>
                    Dental 24H Emergency
                  </span>
                }
                title="Gentle, friendly treatment from our locally practice."
                description="Lorem ipsum is placeholder text commonly used in the graphic, print, and publishing industries for previewing layouts and visual mockups."
              />

              <div className="theme-btn" style={{ marginTop: "24px" }}>
                <Link
                  to="/"
                  style={{
                    backgroundColor: navyColor,
                    color: "#ffffff",
                  }}>
                  Book an appointment
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Emergency;
