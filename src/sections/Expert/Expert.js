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
                    font-weight: 500;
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
                title="Top-notch dentistry, from Seattle's top dentists."
                description="Lorem ipsum is placeholder text commonly used in the graphic, print, and publishing industries for previewing layouts"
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
