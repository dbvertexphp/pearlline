import React, { useEffect, useState } from "react";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../sections/Footer/Footer";
import { BACKEND_URL } from "../../config";
import sanitizeHtml from "../../utils/sanitizeHtml";
import "./LegalPage.scss";

// endpoint: e.g. "privacy-policy" -> {BACKEND_URL}/admin/privacy-policy
const LegalPage = ({ title, endpoint }) => {
  const [content, setContent] = useState("");
  const [status, setStatus] = useState("loading"); // loading | done | error

  useEffect(() => {
    window.scrollTo(0, 0);
    const controller = new AbortController();
    setStatus("loading");

    const load = async () => {
      try {
        const res = await fetch(`${BACKEND_URL}/admin/${endpoint}`, {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = await res.json();
        setContent(sanitizeHtml(json?.data?.content));
        setStatus("done");
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error(`Failed to load ${endpoint}:`, err);
          setStatus("error");
        }
      }
    };

    load();
    return () => controller.abort();
  }, [endpoint]);

  return (
    <>
      <Navbar />
      <section className="legal-section">
        <div className="container">
          <h1 className="legal-title">{title}</h1>
          <div className="legal-card">
            {status === "loading" && <p className="legal-msg">Loading...</p>}
            {status === "error" && (
              <p className="legal-msg">Content could not be loaded. Please try again later.</p>
            )}
            {status === "done" && !content && (
              <p className="legal-msg">Content will be updated soon.</p>
            )}
            {status === "done" && content && (
              <div
                className="legal-content"
                dangerouslySetInnerHTML={{ __html: content }}
              />
            )}
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
};

export default LegalPage;