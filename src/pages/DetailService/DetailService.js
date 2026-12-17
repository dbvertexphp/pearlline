import React, { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../sections/Footer/Footer";
import { BACKEND_URL } from "../../config";
import sanitizeHtml from "../../utils/sanitizeHtml";
import "./DetailService.scss";

const buildImageUrl = (imgPath, originUrl) => {
  if (!imgPath || typeof imgPath !== "string") return "";
  if (imgPath.startsWith("http://") || imgPath.startsWith("https://")) {
    return imgPath;
  }
  return `${originUrl}${imgPath.startsWith("/") ? "" : "/"}${imgPath}`;
};

const DetailService = () => {
  const { id } = useParams();
  const location = useLocation();
  const initialFromState = location.state?.service || null;

  const [service, setService] = useState(initialFromState);
  const [allServices, setAllServices] = useState([]);
  const [activeImg, setActiveImg] = useState(0);
  const [loading, setLoading] = useState(!initialFromState);
  const [error, setError] = useState("");

  useEffect(() => {
    setActiveImg(0);
    if (location.state?.service) {
      setService(location.state.service);
      setLoading(false);
    }
  }, [id, location.state]);

  useEffect(() => {
    const controller = new AbortController();
    const originUrl = BACKEND_URL.replace(/\/api\/?$/, "");

    const loadService = async () => {
      try {
        const res = await fetch(`${BACKEND_URL}/admin/image-guides`, {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        const json = await res.json();
        const list = Array.isArray(json?.data) ? json.data : [];

        const mapped = list.map((item, idx) => {
          const images =
            Array.isArray(item.images) ?
              item.images
                .map((p) => buildImageUrl(p, originUrl))
                .filter(Boolean)
            : [];
          return {
            id: String(item.id || item._id || idx),
            title: item.title || "Dental Service",
            rawDescription: item.description || "",
            fullDescription: item.description || "",
            images,
            image: images[0] || "",
          };
        });

        setAllServices(mapped);

        const found =
          mapped.find((s) => String(s.id) === String(id)) ||
          (mapped.length > 0 && !initialFromState ? mapped[0] : null);

        if (found) {
          setService(found);
          setError("");
        } else if (!initialFromState) {
          setError("Service not found.");
        }
      } catch (err) {
        if (err.name !== "AbortError" && !initialFromState) {
          console.error("Failed to load service detail:", err);
          setError("Could not load service details. Please try again.");
        }
      } finally {
        setLoading(false);
      }
    };

    loadService();
    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const images = Array.isArray(service?.images)
    ? service.images.filter(Boolean)
    : service?.image
      ? [service.image]
      : [];

  const safeHtml = sanitizeHtml(
    service?.rawDescription || service?.fullDescription || service?.description || "",
  );

  const otherServices = allServices.filter(
    (s) => String(s.id) !== String(service?.id),
  );

  const prevImg = () =>
    setActiveImg((i) => (i - 1 + images.length) % images.length);
  const nextImg = () => setActiveImg((i) => (i + 1) % images.length);

  return (
    <>
      <Navbar />

      <section className="detail-service-page">
        <div className="detail-hero">
          <div className="container">
            <Link to="/" className="back-link">
              &larr; Back to Home
            </Link>
            <span className="detail-eyebrow">Service Details</span>
            <h1>{service?.title || (loading ? "Loading..." : "Service Detail")}</h1>
          </div>
        </div>

        <div className="container">
          {loading ? (
            <div className="detail-state-card">Loading service details...</div>
          ) : error && !service ? (
            <div className="detail-state-card error">{error}</div>
          ) : (
            <div className="row g-4">
              {/* Main Content Column */}
              <div className="col-lg-8">
                {images.length > 0 && (
                  <div className="detail-gallery-card">
                    <div className="detail-main-img">
                      <img
                        src={images[activeImg] || images[0]}
                        alt={`${service.title} ${activeImg + 1}`}
                      />
                      {images.length > 1 && (
                        <>
                          <button
                            type="button"
                            className="gallery-nav prev"
                            onClick={prevImg}
                            aria-label="Previous image">
                            &#8249;
                          </button>
                          <button
                            type="button"
                            className="gallery-nav next"
                            onClick={nextImg}
                            aria-label="Next image">
                            &#8250;
                          </button>
                          <span className="img-counter">
                            {activeImg + 1} / {images.length}
                          </span>
                        </>
                      )}
                    </div>

                    {images.length > 1 && (
                      <div className="detail-thumbs">
                        {images.map((src, idx) => (
                          <button
                            key={src + idx}
                            type="button"
                            className={`thumb-btn ${idx === activeImg ? "active" : ""}`}
                            onClick={() => setActiveImg(idx)}>
                            <img
                              src={src}
                              alt={`${service.title} thumbnail ${idx + 1}`}
                            />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                <div className="detail-content-card">
                  <h2>About {service.title}</h2>
                  {safeHtml ? (
                    <div
                      className="detail-rich-body"
                      dangerouslySetInnerHTML={{ __html: safeHtml }}
                    />
                  ) : (
                    <p className="mb-0 text-muted">
                      Detailed information will be updated soon.
                    </p>
                  )}
                </div>
              </div>

              {/* Sidebar: Book CTA & Other Services */}
              <div className="col-lg-4">
                <div className="detail-cta-card">
                  <h3>Need this treatment?</h3>
                  <p>
                    Schedule a 30-minute consultation with our dental
                    specialists and get a personalized care plan.
                  </p>
                  <Link to="/book-appointment" className="cta-primary-btn">
                    Book Appointment &rarr;
                  </Link>
                  <a href="tel:+918010201080" className="cta-call-btn">
                    Call +91 8010201080
                  </a>
                </div>

                {otherServices.length > 0 && (
                  <div className="other-services-card">
                    <h3>Other Services</h3>
                    <ul>
                      {otherServices.map((item) => (
                        <li key={item.id}>
                          <Link
                            to={`/detail-service/${item.id}`}
                            state={{ service: item }}>
                            {item.image && (
                              <img src={item.image} alt={item.title} />
                            )}
                            <span>{item.title}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
};

export default DetailService;
