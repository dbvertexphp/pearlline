import React, { useEffect, useState } from "react";
import "./Banner.scss";
import { Link } from "react-router-dom";
import icon from "../../assets/banner/icons/Calling.png";
import bannerImg from "../../assets/banner/1.png";
import doctorImg from "../../assets/banner/doctor.png";
import bannerPattern from "../../assets/banner/pattern_02.png";
import shapeOne from "../../assets/banner/vector_01.png";
import shapeTwo from "../../assets/banner/vector_02.png";
import shapeThree from "../../assets/banner/vector_03.png";
import shapeFour from "../../assets/banner/pattern.png";
import { BACKEND_URL } from "../../config";

const buildImageUrl = (imgPath, originUrl) => {
  if (!imgPath || typeof imgPath !== "string") return "";
  if (imgPath.startsWith("http://") || imgPath.startsWith("https://")) {
    return imgPath;
  }
  return `${originUrl}${imgPath.startsWith("/") ? "" : "/"}${imgPath}`;
};

const Banner = () => {
  const [banners, setBanners] = useState([]);
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const originUrl = BACKEND_URL.replace(/\/api\/?$/, "");

    const loadBanners = async () => {
      try {
        const res = await fetch(`${BACKEND_URL}/admin/banners`, {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        const json = await res.json();
        const list =
          Array.isArray(json?.data) ? json.data
          : Array.isArray(json?.banners) ? json.banners
          : [];

        const mapped = [...list]
          .sort((a, b) => (a.sNo || 0) - (b.sNo || 0))
          .map((item, idx) => ({
            id: item.id || item._id || idx,
            title: item.title || "banner model",
            imageUrl: buildImageUrl(item.imageUrl, originUrl),
          }))
          .filter((b) => b.imageUrl);

        if (mapped.length > 0) {
          setBanners(mapped);
          setCurrent(0);
        }
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error("Failed to load banners:", err);
        }
      }
    };

    loadBanners();
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (banners.length < 2 || paused) return undefined;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [banners.length, paused]);

  const hasDynamic = banners.length > 0;
  const prevSlide = () =>
    setCurrent((prev) => (prev - 1 + banners.length) % banners.length);
  const nextSlide = () =>
    setCurrent((prev) => (prev + 1) % banners.length);

  return (
    <section className="section-bg section-common banner-section">
      <div className="d-table">
        <div className="d-table-cell">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-6">
                <div
                  className="banner-text"
                  data-aos="fade-up"
                  data-aos-duration="2000">
                  <div className="banner-eyebrow">
                    <span className="eyebrow-dot" />
                    <span>Trusted Dental &amp; Smile Makeover Studio</span>
                  </div>
                  <h1>
                    Entrust your <span>smile</span> to professionals
                  </h1>
                  <p className="banner-lead">
                    Experience gentle, modern dentistry crafted around your
                    comfort. From routine checkups to complete smile makeovers,
                    we keep every visit calm and stress-free.
                  </p>

                  <div className="banner-bottom">
                    <div className="theme-btn">
                      <Link to="/book-appointment">
                        Book an appointment
                        <span className="btn-arrow" aria-hidden="true">
                          &rarr;
                        </span>
                      </Link>
                    </div>

                    <div className="banner-call">
                      <div className="icon">
                        <img src={icon} alt="icon" />
                      </div>
                      <div className="call-text">
                        <p>Dental 24H Emergency</p>
                        <h6>+91 8010201080</h6>
                      </div>
                    </div>
                  </div>

                  <div className="banner-stats">
                    <div className="stat-item">
                      <strong>15+</strong>
                      <span>Years Experience</span>
                    </div>
                    <div className="stat-divider" />
                    <div className="stat-item">
                      <strong>10k+</strong>
                      <span>Happy Smiles</span>
                    </div>
                    <div className="stat-divider" />
                    <div className="stat-item">
                      <strong>4.9 &#9733;</strong>
                      <span>Patient Rating</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="col-lg-6">
                <div
                  className="banner-img-area"
                  data-aos="fade-up"
                  data-aos-duration="2000"
                  data-aos-delay="500">
                  {hasDynamic ? (
                    <div
                      className={`banner-img banner-img-dynamic ${paused ? "is-paused" : ""}`}
                      onMouseEnter={() => setPaused(true)}
                      onMouseLeave={() => setPaused(false)}>
                      <div className="banner-stage">
                        {banners.map((item, idx) => (
                          <div
                            className={`banner-slide ${idx === current ? "is-active" : ""}`}
                            key={item.id}>
                            <img
                              src={item.imageUrl}
                              alt={item.title}
                              onError={(e) => {
                                e.currentTarget.onerror = null;
                                e.currentTarget.src = bannerImg;
                              }}
                            />
                          </div>
                        ))}
                        <div className="banner-scrim" />
                      </div>

                      {banners.length > 1 && (
                        <>
                          <button
                            type="button"
                            className="banner-nav-btn prev-btn"
                            onClick={prevSlide}
                            aria-label="Previous banner">
                            &#8249;
                          </button>
                          <button
                            type="button"
                            className="banner-nav-btn next-btn"
                            onClick={nextSlide}
                            aria-label="Next banner">
                            &#8250;
                          </button>

                          <div className="banner-controls">
                            <span className="banner-counter">
                              {String(current + 1).padStart(2, "0")} /{" "}
                              {String(banners.length).padStart(2, "0")}
                            </span>
                            <div className="banner-dots">
                              {banners.map((item, idx) => (
                                <button
                                  key={item.id}
                                  type="button"
                                  className={`banner-dot ${idx === current ? "active" : ""}`}
                                  onClick={() => setCurrent(idx)}
                                  aria-label={`Go to banner ${idx + 1}`}
                                />
                              ))}
                            </div>
                          </div>

                          <div
                            key={current}
                            className="banner-progress"
                          />
                        </>
                      )}
                    </div>
                  ) : (
                    <div className="banner-img">
                      <img src={bannerImg} alt="banner model" />
                    </div>
                  )}
                  <div className="info-box">
                    <div className="info-img">
                      <img src={doctorImg} alt="doctor" />
                    </div>
                    <div className="info-text">
                      <p>Dr. Samantha Alice</p>
                      <p>
                        <small>Consultant</small>
                      </p>
                    </div>
                  </div>

                  {/* Vector Shapes */}
                  <div className="shapes">
                    <img src={shapeOne} alt="shape" />
                    <img src={shapeTwo} alt="shape" />
                    <img src={shapeThree} alt="shape" />
                    <img src={shapeFour} alt="shape" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Banner Pattern Vector*/}
      <img
        className="banner-pattern"
        src={bannerPattern}
        alt="banner pattern"
      />
    </section>
  );
};

export default Banner;
