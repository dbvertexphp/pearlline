import React from "react";
import "./Faq.scss";
import SectionTitle from "../../components/SectionTitle/SectionTitle";

const Faq = () => {
  const navyColor = "#001f45";

  return (
    <section
      className="faq-section pt-100 pb-70"
      data-aos="fade-up"
      data-aos-duration="2000">
      <style>{`
                .faq-section .section-title span {
                    color: ${navyColor} !important;
                }

                .faq-section .accordion-item {
                    border: 1px solid rgba(0, 31, 69, 0.14);
                    border-radius: 10px !important;
                    margin-bottom: 14px;
                    overflow: hidden;
                    box-shadow: 0 4px 14px rgba(0, 31, 69, 0.05);
                }

                .faq-section .accordion-button {
                    background-color: #ffffff;
                    color: ${navyColor};
                    font-weight: 600;
                    box-shadow: none !important;
                    transition: background-color 0.25s ease, color 0.25s ease;
                }

                .faq-section .accordion-button:hover {
                    background-color: rgba(0, 31, 69, 0.06);
                    color: ${navyColor};
                }

                .faq-section .accordion-button:not(.collapsed),
                .faq-section .accordion-button:not(.collapsed):hover,
                .faq-section .accordion-button:focus {
                    background-color: ${navyColor} !important;
                    color: #ffffff !important;
                    border-color: ${navyColor} !important;
                    box-shadow: none !important;
                }

                .faq-section .accordion-button:not(.collapsed)::after {
                    filter: brightness(0) invert(1);
                }

                .faq-section .accordion-body {
                    background-color: #ffffff;
                    color: #334155;
                    border-top: 1px solid rgba(0, 31, 69, 0.1);
                }
            `}</style>

      <div className="container">
        <SectionTitle subTitle="FAQ" title="Frequently asked question" />

        <div className="accordian-area">
          <div className="accordion" id="accordionExample">
            <div className="accordion-item">
              <h2 className="accordion-header" id="headingOne">
                <button
                  className="accordion-button"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseOne"
                  aria-expanded="true"
                  aria-controls="collapseOne">
                  Is there any cost or obligation if l request an offer?
                </button>
              </h2>
              <div
                id="collapseOne"
                className="accordion-collapse collapse show"
                aria-labelledby="headingOne"
                data-bs-parent="#accordionExample">
                <div className="accordion-body">
                  I see Coint being a long-term part of my business structure.
                  Not just for this business, but also our future endeavors.
                </div>
              </div>
            </div>

            <div className="accordion-item">
              <h2 className="accordion-header" id="headingTwo">
                <button
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseTwo"
                  aria-expanded="false"
                  aria-controls="collapseTwo">
                  What kind of construction services will be purchased?
                </button>
              </h2>
              <div
                id="collapseTwo"
                className="accordion-collapse collapse"
                aria-labelledby="headingTwo"
                data-bs-parent="#accordionExample">
                <div className="accordion-body">
                  I see Coint being a long-term part of my business structure.
                  Not just for this business, but also our future endeavors.
                </div>
              </div>
            </div>

            <div className="accordion-item">
              <h2 className="accordion-header" id="headingThree">
                <button
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseThree"
                  aria-expanded="false"
                  aria-controls="collapseThree">
                  How Do I Print My Auto Insurance ID Card?
                </button>
              </h2>
              <div
                id="collapseThree"
                className="accordion-collapse collapse"
                aria-labelledby="headingThree"
                data-bs-parent="#accordionExample">
                <div className="accordion-body">
                  I see Coint being a long-term part of my business structure.
                  Not just for this business, but also our future endeavors.
                </div>
              </div>
            </div>

            <div className="accordion-item">
              <h2 className="accordion-header" id="headingFour">
                <button
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseFour"
                  aria-expanded="false"
                  aria-controls="collapseFour">
                  If I Am Moving, Will I Need To Request A New Agent?
                </button>
              </h2>
              <div
                id="collapseFour"
                className="accordion-collapse collapse"
                aria-labelledby="headingFour"
                data-bs-parent="#accordionExample">
                <div className="accordion-body">
                  I see Coint being a long-term part of my business structure.
                  Not just for this business, but also our future endeavors.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Faq;
