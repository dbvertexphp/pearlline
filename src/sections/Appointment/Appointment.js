import React from "react";
import "./Appointment.scss";
import SectionTitle from "../../components/SectionTitle/SectionTitle";
import { AiFillHome } from "react-icons/ai";
import ContactForm from "../../components/ContactForm/ContactForm";

const Appointment = () => {
  const navyColor = "#001f3f";
  const navyHoverColor = "#003366";

  const mapLink =
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d158857.72810807265!2d-0.24168024584704212!3d51.52877184047419!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f131!3m3!1m2!1s0x47d8a00baf21de75%3A0x52963a5addd52a99!2sLondon%2C%20UK!5e0!3m2!1sen!2sbd!4v1666254073802!5m2!1sen!2sbd";

  return (
    <section
      className="appointment-section pb-70"
      data-aos="fade-up"
      data-aos-duration="2000">
      <style>{`
                .appointment-section .section-title span,
                .appointment-section .section-title p:first-child,
                .appointment-section .sub-title {
                    color: ${navyColor} !important;
                }

                .appointment-section .location-name svg {
                    color: ${navyColor} !important;
                    fill: ${navyColor} !important;
                    font-size: 20px;
                    flex-shrink: 0;
                }

                .appointment-section .appointment-form-area button[type="submit"],
                .appointment-section .appointment-form-area .theme-btn a,
                .appointment-section .appointment-form-area .theme-btn button {
                    background-color: #81d7f9 !important;
                    border-color: #81d7f9 !important;
                    color: #001f3f !important;
                    font-weight: 700;
                    transition: background-color 0.25s ease, transform 0.25s ease, box-shadow 0.25s ease;
                }

                .appointment-section .appointment-form-area button[type="submit"]:hover,
                .appointment-section .appointment-form-area .theme-btn a:hover,
                .appointment-section .appointment-form-area .theme-btn button:hover {
                    background-color: #5ecbf7 !important;
                    border-color: #5ecbf7 !important;
                    color: #001f3f !important;
                    transform: translateY(-2px);
                    box-shadow: 0 10px 22px rgba(129, 215, 249, 0.45);
                }

                .appointment-section .google-map {
                    border-radius: 24px;
                    overflow: hidden;
                    box-shadow: 0 20px 45px rgba(0, 31, 63, 0.12);
                }

                .appointment-section .appointment-form-area {
                    background: #ffffff;
                    border: 1px solid rgba(0, 31, 63, 0.08);
                    border-radius: 26px;
                    padding: 36px 34px;
                    box-shadow: 0 20px 50px rgba(0, 31, 63, 0.08);
                }

                .appointment-section .appointment-form-area input:focus,
                .appointment-section .appointment-form-area textarea:focus,
                .appointment-section .appointment-form-area select:focus {
                    border-color: ${navyColor} !important;
                    outline: none;
                }
            `}</style>

      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-5 col-md-6">
            <div className="google-map">
              <iframe title="map" src={mapLink}></iframe>

              <div className="location-name">
                <AiFillHome style={{ color: navyColor }} />
                <p>35 West Dental Street California 1004</p>
              </div>
            </div>
          </div>
          <div className="col-lg-7 col-md-6">
            <div className="appointment-form-area">
              <SectionTitle
                subTitle={
                  <span style={{ color: navyColor, fontWeight: 700 }}>
                    CONTACT US
                  </span>
                }
                title="Get in touch with our team"
                description="Have a question about treatments, pricing, or clinic hours? Send us a message and our team will get back to you promptly."
              />

              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Appointment;
