import React from "react";
import "./Symptoms.scss";
import IconList from "../../components/IconList/IconList";
import SectionTitle from "../../components/SectionTitle/SectionTitle";
import iconOne from "../../assets/symptoms/1.png";
import iconTwo from "../../assets/symptoms/2.png";
import iconThree from "../../assets/symptoms/3.png";
import iconFour from "../../assets/symptoms/4.png";
import iconFive from "../../assets/symptoms/5.png";

const Symptoms = () => {
  const navyColor = "#001f45";

  const symptomsData = [
    {
      icon: iconOne,
      title: "Spontaneous pain",
      description: "Spontaneous pain even when youre not eating or drinking",
    },
    {
      icon: iconTwo,
      title: "Discoloration of tooth",
      description: "Darkening or discoloration of a tooth",
    },
    {
      icon: iconThree,
      title: "Middle night pain",
      description: "Pain that wakes you up in the middle of the night",
    },
    {
      icon: iconFour,
      title: "Tenderness in gums",
      description: "From floss bosses to sweet tooths, every mouth is welcome.",
    },
    {
      icon: iconFive,
      title: "Extreme sensitivity",
      description:
        "Extreme sensitivity to cold or heat when your’e drink or eat",
    },
  ];

  return (
    <section
      className="symptoms-section section-common pt-100 pb-70"
      data-aos="fade-up"
      data-aos-duration="2000">
      <style>{`
                .symptoms-section .section-title span {
                    color: ${navyColor} !important;
                }

                .symptoms-section .section-title h2 {
                    color: ${navyColor} !important;
                }

                .symptoms-section .icon-list-box h4,
                .symptoms-section .icon-list-box h5,
                .symptoms-section .icon-list-box h6,
                .symptoms-section [class*="icon"] h4,
                .symptoms-section [class*="icon"] h5,
                .symptoms-section [class*="icon"] h6 {
                    color: ${navyColor} !important;
                    transition: color 0.3s ease;
                }

                .symptoms-section .icon-list-box .icon,
                .symptoms-section .icon-list-box .icon-box,
                .symptoms-section [class*="icon-box"] .icon {
                    background-color: rgba(0, 31, 69, 0.08) !important;
                    border: 1px solid rgba(0, 31, 69, 0.16) !important;
                    border-radius: 14px;
                    transition: all 0.3s ease;
                }

                .symptoms-section .icon-list-box:hover .icon,
                .symptoms-section .icon-list-box:hover .icon-box,
                .symptoms-section [class*="icon-box"]:hover .icon {
                    background-color: ${navyColor} !important;
                    border-color: ${navyColor} !important;
                    transform: translateY(-3px);
                    box-shadow: 0 10px 22px rgba(0, 31, 69, 0.22);
                }

                .symptoms-section .icon-list-box:hover .icon img,
                .symptoms-section .icon-list-box:hover .icon-box img,
                .symptoms-section [class*="icon-box"]:hover .icon img {
                    filter: brightness(0) invert(1);
                }

                .symptoms-section .icon-list-box:hover h4,
                .symptoms-section .icon-list-box:hover h5,
                .symptoms-section .icon-list-box:hover h6 {
                    color: ${navyColor} !important;
                }
            `}</style>

      <div className="container">
        <SectionTitle
          subTitle="Symptoms"
          title="Sign and symptoms you need root canal"
          description="Lorem ipsum is placeholder text commonly used in the graphic, print, and publishing industries for previewing layouts and visual mockups."
        />

        <div className="row">
          {symptomsData.map((singleSymptoms) => (
            <IconList
              key={singleSymptoms.title}
              icon={singleSymptoms.icon}
              title={singleSymptoms.title}
              description={singleSymptoms.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Symptoms;
