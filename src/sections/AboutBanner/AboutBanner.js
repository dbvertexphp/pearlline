import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./AboutBanner.scss";
import bannerOne from "../../assets/about/banner/banner_1.png";
import bannerTwo from "../../assets/about/banner/banner_2.png";
import pattern from "../../assets/banner/pattern.png";
import { BACKEND_URL } from "../../config";

const defaultText =
  "We want you to feel amazing about your oral wellness. Not just twice a year, but every time you take a bite, tell a joke, laugh, or share a kiss.";

const ALLOWED_TAGS = new Set([
  "P",
  "UL",
  "OL",
  "LI",
  "STRONG",
  "B",
  "EM",
  "I",
  "U",
  "BR",
  "H1",
  "H2",
  "H3",
  "H4",
  "H5",
  "H6",
  "SPAN",
  "DIV",
]);

// Keep only safe structural tags; drop all attributes (style/class/on*) and scripts.
const sanitizeHtml = (html) => {
  if (!html || typeof html !== "string") return "";
  const doc = new DOMParser().parseFromString(html, "text/html");

  const clean = (node) => {
    Array.from(node.childNodes).forEach((child) => {
      if (child.nodeType === 8) {
        child.remove();
      } else if (child.nodeType === 1) {
        if (!ALLOWED_TAGS.has(child.tagName)) {
          if (
            ["SCRIPT", "STYLE", "IFRAME", "OBJECT", "EMBED"].includes(
              child.tagName,
            )
          ) {
            child.remove();
            return;
          }
          clean(child);
          child.replaceWith(...Array.from(child.childNodes));
          return;
        }
        Array.from(child.attributes).forEach((a) =>
          child.removeAttribute(a.name),
        );
        clean(child);
      }
    });
  };

  clean(doc.body);
  return doc.body.innerHTML.trim();
};
const AboutBanner = () => {
  const navyColor = "#001f45";
  const [content, setContent] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const loadAbout = async () => {
      try {
        const res = await fetch(`${BACKEND_URL}/admin/about-us`, {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = await res.json();
        const safe = sanitizeHtml(json?.data?.content);
        if (safe) setContent(safe);
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error("Failed to load about-us:", err);
        }
      }
    };

    loadAbout();
    return () => controller.abort();
  }, []);
  return (
    <section
      className="about-section"
      data-aos="fade-up"
      data-aos-duration="2000">
      <style>{`
                .about-section .theme-btn a {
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

                .about-section .theme-btn a:hover {
                    background-color: #002f66 !important;
                    border-color: #002f66 !important;
                    color: #ffffff !important;
                    transform: translateY(-2px);
                    box-shadow: 0 12px 24px rgba(0, 31, 69, 0.32);
                }

                .about-section .about-rich-content {
                    background: #ffffff;
                    border-left: 5px solid ${navyColor};
                    border-radius: 14px;
                    padding: 24px 28px;
                    margin-bottom: 35px;
                    box-shadow: 0 10px 30px rgba(0, 31, 69, 0.10);
                    color: #4a5568;
                    font-size: 15px;
                    line-height: 1.75;
                    text-align: left;
                }

                .about-section .about-rich-content p,
                .about-section .about-rich-content div {
                    margin-bottom: 12px;
                }

                .about-section .about-rich-content strong,
                .about-section .about-rich-content b {
                    color: ${navyColor};
                    font-weight: 700;
                }

                .about-section .about-rich-content em,
                .about-section .about-rich-content i {
                    color: #002f66;
                }

                .about-section .about-rich-content h1,
                .about-section .about-rich-content h2,
                .about-section .about-rich-content h3,
                .about-section .about-rich-content h4 {
                    font-size: 20px;
                    font-weight: 700;
                    color: ${navyColor};
                    margin: 18px 0 10px;
                }

                .about-section .about-rich-content ul,
                .about-section .about-rich-content ol {
                    list-style: none;
                    padding: 0;
                    margin: 0 0 12px;
                }

                .about-section .about-rich-content ol {
                    counter-reset: about-item;
                }

                .about-section .about-rich-content li {
                    position: relative;
                    padding: 10px 12px 10px 38px;
                    margin-bottom: 8px;
                    background: rgba(0, 31, 69, 0.04);
                    border-radius: 10px;
                }

                .about-section .about-rich-content ul li::before {
                    content: "\\2713";
                    position: absolute;
                    left: 12px;
                    top: 10px;
                    color: ${navyColor};
                    font-weight: 700;
                }

                .about-section .about-rich-content ol li {
                    counter-increment: about-item;
                }

                .about-section .about-rich-content ol li::before {
                    content: counter(about-item);
                    position: absolute;
                    left: 10px;
                    top: 11px;
                    width: 20px;
                    height: 20px;
                    border-radius: 50%;
                    background: ${navyColor};
                    color: #fff;
                    font-size: 12px;
                    font-weight: 700;
                    line-height: 20px;
                    text-align: center;
                }

                .about-section .about-rich-content > :last-child {
                    margin-bottom: 0;
                }
            `}</style>

      <div className="d-table">
        <div className="d-table-cell">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-5">
                <div className="about-banner-text">
                  <h2>About Us</h2>
                  {content ?
                    <div
                      className="about-rich-content"
                      dangerouslySetInnerHTML={{ __html: content }}
                    />
                  : <p>{defaultText}</p>}

                  <div className="theme-btn">
                    <Link to="/contact">Contact Us</Link>
                  </div>
                </div>
              </div>
              <div className="col-lg-7">
                <div className="about-banner-img">
                  <img src={bannerOne} alt="about banner" />
                  <img src={bannerTwo} alt="about banner two" />
                  <img
                    className="pattern"
                    src={pattern}
                    alt="about banner two"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutBanner;
