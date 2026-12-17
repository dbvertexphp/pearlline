import React from "react";
import "./Expert.scss";
import SectionTitle from "../../components/SectionTitle/SectionTitle";
import { BsFillCheckCircleFill } from "react-icons/bs";
import expertImg from "../../assets/expert.png";

const Expert = () => {
  const navyColor = "#001f3f";

  const features = [
    "Top quality dental team",
    "State of the art dental services",
    "Discount on all dental treatment",
  ];

  return (
    <section
      className="expert-section"
      data-aos="fade-up"
      data-aos-duration="2000">
      <style>{`
                .expert-section .section-title span,
                .expert-section .section-title p:first-child,
                .expert-section .sub-title {
                    color: ${navyColor} !important;
                }

                .expert-section ul {
                    list-style: none;
                    padding-left: 0;
                    margin-top: 20px;
                }

                .expert-section ul li {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    margin-bottom: 12px;
                    padding: 12px 16px;
                    border-radius: 12px;
                    background: rgba(0, 31, 63, 0.045);
                    border: 1px solid rgba(0, 31, 63, 0.08);
                    font-weight: 600;
                    color: ${navyColor};
                    transition: transform 0.2s ease, background-color 0.2s ease;
                }

                .expert-section ul li:hover {
                    transform: translateX(4px);
                    background: rgba(0, 31, 63, 0.08);
                }

                .expert-section .expert-img img {
                    border-radius: 26px;
                    box-shadow: 0 22px 48px rgba(0, 31, 63, 0.14);
                }

                .expert-section ul li svg {
                    color: ${navyColor} !important;
                    fill: ${navyColor} !important;
                    font-size: 18px;
                    flex-shrink: 0;
                }
            `}</style>

      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6 col-md-6">
            <div className="expert-text">
              <SectionTitle
                subTitle={
                  <span style={{ color: navyColor, fontWeight: 700 }}>
                    EXPERTS IN DENTAL
                  </span>
                }
                title="Top-notch dentistry, from experienced dental specialists."
                description="Our team combines clinical expertise with modern, minimally invasive technology to deliver predictable, long-lasting results."
              />

              <ul>
                {features.map((item) => (
                  <li key={item}>
                    <BsFillCheckCircleFill style={{ color: navyColor }} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="col-lg-6 col-md-6">
            <div className="expert-img">
              <img src={expertImg} alt="expert" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Expert;
