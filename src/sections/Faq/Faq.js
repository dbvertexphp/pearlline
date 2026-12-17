import React, { useEffect, useState } from "react";
import "./Faq.scss";
import SectionTitle from "../../components/SectionTitle/SectionTitle";
import { BACKEND_URL } from "../../config";

const defaultFaqs = [
  {
    id: "default-1",
    question: "How often should I visit the dentist for a checkup?",
    answer:
      "You should visit the dentist every 6 months for a routine checkup and professional cleaning.",
  },
];

// "2. What happens..." -> "What happens..."
const cleanQuestion = (q) =>
  typeof q === "string" ? q.replace(/^\s*\d+\s*[.)-]\s*/, "").trim() : "";

const Faq = () => {
  const navyColor = "#001f45";
  const [faqs, setFaqs] = useState(defaultFaqs);

  useEffect(() => {
    const controller = new AbortController();

    const loadFaqs = async () => {
      try {
        const res = await fetch(`${BACKEND_URL}/admin/faqs`, {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        const json = await res.json();
        const list = Array.isArray(json?.data)
          ? json.data
          : Array.isArray(json?.faqs)
            ? json.faqs
            : [];

        if (list.length > 0) {
          const sorted = [...list].sort((a, b) => (a.sNo || 0) - (b.sNo || 0));
          setFaqs(
            sorted.map((item, idx) => ({
              id: item.id || item._id || idx,
              question: cleanQuestion(item.question),
              answer: item.answer || "",
            })),
          );
        }
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error("Failed to load FAQs:", err);
        }
      }
    };

    loadFaqs();
    return () => controller.abort();
  }, []);

  return (
    <section
      id="faq"
      className="faq-section pt-100 pb-70"
      style={{ scrollMarginTop: "80px" }}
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
            {faqs.map((faq, index) => {
              const headingId = `heading-${index}`;
              const collapseId = `collapse-${index}`;
              const isFirst = index === 0;
              return (
                <div className="accordion-item" key={faq.id}>
                  <h2 className="accordion-header" id={headingId}>
                    <button
                      className={`accordion-button ${isFirst ? "" : "collapsed"}`}
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target={`#${collapseId}`}
                      aria-expanded={isFirst ? "true" : "false"}
                      aria-controls={collapseId}>
                      {faq.question}
                    </button>
                  </h2>
                  <div
                    id={collapseId}
                    className={`accordion-collapse collapse ${isFirst ? "show" : ""}`}
                    aria-labelledby={headingId}
                    data-bs-parent="#accordionExample">
                    <div className="accordion-body">{faq.answer}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Faq;