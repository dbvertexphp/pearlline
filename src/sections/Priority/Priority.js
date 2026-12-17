import React from "react";
import { Link } from "react-router-dom";
import SectionTitle from "../../components/SectionTitle/SectionTitle";
import priorityImg from "../../assets/about/priority.png";
import "./Priority.scss";

const Priority = () => {
  const navyColor = "#001f45";

  return (
    <section
      className="priority-section emergency-section"
      data-aos="fade-up"
      data-aos-duration="2000">
      <style>{`
                .priority-section .section-title span {
                    color: ${navyColor} !important;
                }

                .priority-section .theme-btn a {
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

                .priority-section .theme-btn a:hover {
                    background-color: #002f66 !important;
                    border-color: #002f66 !important;
                    color: #ffffff !important;
                    transform: translateY(-2px);
                    box-shadow: 0 12px 24px rgba(0, 31, 69, 0.32);
                }
            `}</style>

      <div className="container-fluid">
        <div className="row align-items-center">
          <div className="col-lg-6 col-md-6">
            <div className="priority-img">
              <img src={priorityImg} alt="Emergency" />
            </div>
          </div>
          <div className="col-lg-6 col-md-6">
            <div className="priority-text">
              <SectionTitle
                subTitle="OUR PRIORITY"
                title="Our clients are our priority"
                description="Every smile is unique, so every treatment plan is too. We listen first, explain your options clearly, and care for you with gentle hands and honest advice."
              />

              <div className="theme-btn">
                <Link to="/book-appointment">Book an appointment</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Priority;
