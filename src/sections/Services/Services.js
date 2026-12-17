import React, { useEffect, useState } from "react";
import SectionTitle from "../../components/SectionTitle/SectionTitle";
import "./Services.scss";
import ServicesData from "./ServiceData";
import Service from "../../components/Service/Service";
import { BsFillArrowRightCircleFill } from "react-icons/bs";
import { BACKEND_URL } from "../../config";

const buildImageUrl = (imgPath, originUrl) => {
  if (!imgPath || typeof imgPath !== "string") return "";
  if (imgPath.startsWith("http://") || imgPath.startsWith("https://")) {
    return imgPath;
  }
  return `${originUrl}${imgPath.startsWith("/") ? "" : "/"}${imgPath}`;
};

const stripHtml = (htmlString) => {
  if (!htmlString || typeof htmlString !== "string") return "";
  const doc = new DOMParser().parseFromString(htmlString, "text/html");
  return (doc.body.textContent || "")
    .replace(/\u00a0/g, " ")
    .replace(/\s+/g, " ")
    .trim();
};

const limitText = (text, maxChars = 140) => {
  if (!text) return "";
  if (text.length <= maxChars) return text;
  return `${text.slice(0, maxChars).trim()}...`;
};

const INITIAL_VISIBLE = 6;

const Services = () => {
  const [services, setServices] = useState(ServicesData);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const originUrl = BACKEND_URL.replace(/\/api\/?$/, "");

    const loadImageGuides = async () => {
      try {
        const res = await fetch(`${BACKEND_URL}/admin/image-guides`, {
          signal: controller.signal,
        });

        if (!res.ok) {
          throw new Error(`HTTP ${res.status}`);
        }

        const json = await res.json();
        const list = Array.isArray(json?.data) ? json.data : [];

        if (list.length > 0) {
          const mapped = list.map((item, idx) => {
            const imageUrls =
              Array.isArray(item.images) ?
                item.images
                  .map((imgPath) => buildImageUrl(imgPath, originUrl))
                  .filter(Boolean)
              : [];

            const cleanDesc = stripHtml(item.description || "");

            return {
              ...item,
              id: item.id || item._id || idx,
              title: item.title || "",
              description: limitText(cleanDesc, 140),
              fullDescription: cleanDesc,
              rawDescription: item.description || "",
              image: imageUrls[0] || "",
              images: imageUrls,
            };
          });

          setServices(mapped);
        }
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error("Failed to load image-guides:", err);
        }
      }
    };

    loadImageGuides();
    return () => controller.abort();
  }, []);

  const visibleServices =
    showAll ? services : services.slice(0, INITIAL_VISIBLE);
  const hasMore = services.length > INITIAL_VISIBLE;

  const colClass =
    visibleServices.length === 1 ? "col-12"
    : visibleServices.length === 2 ? "col-lg-6 col-md-6 col-sm-6"
    : "col-lg-4 col-md-4 col-sm-6";

  return (
    <section
      className="service-section pt-100 pb-70"
      data-aos="fade-up"
      data-aos-duration="2000">
      <div className="container">
        <div className="row">
          <div className="col-lg-6 col-sm-6">
            <SectionTitle
              title="Feel amazing about your oral health"
              subTitle="Services"
            />
          </div>
          <div className="col-lg-6 col-sm-6">
            <p className="service-title-text">
              From preventive checkups and painless root canals to cosmetic
              whitening and dental implants, every treatment is tailored for
              lasting comfort and confidence.
            </p>
          </div>
        </div>

        <div className="row justify-content-center">
          {visibleServices.map((singleService, index) => (
            <Service
              key={singleService.id || index}
              serviceList={singleService}
              colClass={colClass}
            />
          ))}
        </div>
      </div>

      {hasMore && (
        <div className="services-link text-center">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}>
            {showAll ? "Show less" : "View all service list"}
            <BsFillArrowRightCircleFill />
          </button>
        </div>
      )}
    </section>
  );
};

export default Services;
