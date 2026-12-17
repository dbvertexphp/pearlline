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
                    display: inline-flex;
                    align-items: center;
                    gap: 8px;
                    background: linear-gradient(135deg, ${navyColor} 0%, #0a3366 100%) !important;
                    color: #ffffff !important;
                    padding: 15px 28px;
                    border-radius: 12px;
                    text-decoration: none;
                    font-weight: 600;
                    box-shadow: 0 12px 26px rgba(0, 31, 63, 0.24);
                    transition: transform 0.25s ease, box-shadow 0.25s ease;
                }

                .emergency-section .theme-btn a:hover {
                    background: linear-gradient(135deg, ${navyHoverColor} 0%, #0f4382 100%) !important;
                    transform: translateY(-3px);
                    box-shadow: 0 16px 32px rgba(0, 31, 63, 0.34);
                }

                .emergency-section .emergency-img img {
                    border-radius: 26px;
                    box-shadow: 0 22px 48px rgba(0, 31, 63, 0.14);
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
                title="Gentle, prompt care whenever dental emergencies strike."
                description="Sudden toothache, chipped tooth, or swelling? Our dedicated emergency slots ensure you receive fast, compassionate relief the same day."
              />

              <div className="theme-btn" style={{ marginTop: "24px" }}>
                <Link
                  to="/book-appointment"
                  style={{
                    backgroundColor: navyColor,
                    color: "#ffffff",
                  }}>
                  Book an appointment &rarr;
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
