import React, { useState } from "react";
import "./ContactForm.scss";
import icon from "../../assets/banner/icons/Calling.png";
import { BACKEND_URL } from "../../config";

const initialForm = {
  fullName: "",
  email: "",
  phoneNumber: "",
  subject: "",
  message: "",
};

const ContactForm = () => {
  const navyColor = "#001f45";
  const [formData, setFormData] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null); // { type: "success" | "error", text: string }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);

    const payload = {
      fullName: formData.fullName.trim(),
      email: formData.email.trim(),
      phoneNumber: formData.phoneNumber.trim(),
      subject: formData.subject.trim(),
      message: formData.message.trim(),
    };

    try {
      const res = await fetch(`${BACKEND_URL}/admin/queries`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const json = await res.json().catch(() => ({}));
      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || `Request failed (${res.status})`);
      }

      setStatus({
        type: "success",
        text: json?.message || "Your message has been sent successfully! We will contact you soon.",
      });
      setFormData(initialForm);
    } catch (err) {
      setStatus({
        type: "error",
        text: err.message || "Failed to send message. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <style>{`
        .appointment-btn {
          background-color: #81d7f9 !important;
          color: #001f3f !important;
          border: 2px solid #81d7f9 !important;
          padding: 12px 24px;
          border-radius: 10px;
          font-weight: 700;
          box-shadow: 0 8px 20px rgba(129, 215, 249, 0.35);
          transition: all 0.3s ease;
        }

        .appointment-btn:hover {
          background-color: #5ecbf7 !important;
          border-color: #5ecbf7 !important;
          color: #001f3f !important;
          transform: translateY(-2px);
          box-shadow: 0 12px 24px rgba(129, 215, 249, 0.48);
        }

        .appointment-btn:disabled {
          opacity: 0.65;
          cursor: not-allowed;
          transform: none;
        }

        .form-status-msg {
          padding: 12px 16px;
          border-radius: 10px;
          font-size: 14px;
          font-weight: 600;
          margin-bottom: 16px;
        }

        .form-status-msg.success {
          background: #ecfdf5;
          color: #065f46;
          border: 1px solid #a7f3d0;
        }

        .form-status-msg.error {
          background: #fef2f2;
          color: #991b1b;
          border: 1px solid #fecaca;
        }

        .appointment-call {
          display: flex;
          align-items: center;
          gap: 14px;
          background-color: ${navyColor};
          padding: 12px 20px;
          border-radius: 14px;
          cursor: pointer;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          box-shadow: 0 8px 20px rgba(0, 31, 69, 0.22);
        }

        .appointment-call:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 26px rgba(0, 31, 69, 0.35);
        }

        .appointment-call .icon {
          width: 46px;
          height: 46px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.14);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          animation: callPulse 2s infinite;
        }

        .appointment-call .icon img {
          filter: brightness(0) invert(1);
          width: 22px;
          height: 22px;
          animation: phoneRing 2.5s ease-in-out infinite;
        }

        .appointment-call .call-text {
          animation: textSlideIn 0.6s ease-out;
        }

        .appointment-call .call-text p {
          margin: 0 0 2px 0;
          font-size: 13px;
          font-weight: 500;
          color: rgba(255, 255, 255, 0.85) !important;
          letter-spacing: 0.3px;
        }

        .appointment-call .call-text h6 {
          margin: 0;
          font-size: 17px;
          font-weight: 700;
          color: #ffffff !important;
          transition: color 0.3s ease, letter-spacing 0.3s ease;
        }

        .appointment-call:hover .call-text h6 {
          color: #38bdf8 !important;
          letter-spacing: 0.5px;
        }

        @keyframes callPulse {
          0% {
            box-shadow: 0 0 0 0 rgba(255, 255, 255, 0.45);
          }
          70% {
            box-shadow: 0 0 0 12px rgba(255, 255, 255, 0);
          }
          100% {
            box-shadow: 0 0 0 0 rgba(255, 255, 255, 0);
          }
        }

        @keyframes phoneRing {
          0%, 100% {
            transform: rotate(0deg);
          }
          10%, 30% {
            transform: rotate(-14deg);
          }
          20%, 40% {
            transform: rotate(14deg);
          }
          50% {
            transform: rotate(0deg);
          }
        }

        @keyframes textSlideIn {
          from {
            opacity: 0;
            transform: translateX(10px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>

      <div className="row">
        <div className="col-lg-6">
          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              className="form-control"
              placeholder="Enter your name..."
              required
            />
          </div>
        </div>
        <div className="col-lg-6">
          <div className="form-group">
            <label>E-mail Address</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="form-control"
              placeholder="Enter email address..."
              required
            />
          </div>
        </div>
        <div className="col-lg-6">
          <div className="form-group">
            <label>Phone Number</label>
            <input
              type="tel"
              name="phoneNumber"
              value={formData.phoneNumber}
              onChange={handleChange}
              className="form-control"
              placeholder="Enter phone number..."
              required
            />
          </div>
        </div>
        <div className="col-lg-6">
          <div className="form-group">
            <label>Subject</label>
            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              className="form-control"
              placeholder="How can we help you?"
              required
            />
          </div>
        </div>
        <div className="col-lg-12">
          <div className="form-group">
            <label htmlFor="contactMessage">Message</label>
            <textarea
              id="contactMessage"
              name="message"
              value={formData.message}
              onChange={handleChange}
              className="form-control"
              placeholder="Write your message here..."
              rows="4"
              required></textarea>
          </div>
        </div>

        {status && (
          <div className="col-lg-12">
            <div className={`form-status-msg ${status.type}`}>
              {status.text}
            </div>
          </div>
        )}

        <div className="col-lg-6">
          <button
            type="submit"
            className="btn appointment-btn"
            disabled={submitting}>
            {submitting ? "Sending..." : "Send Message"}
          </button>
        </div>
        <div className="col-lg-6">
          <a
            href="tel:+918010201080"
            style={{ textDecoration: "none", display: "block" }}>
            <div className="appointment-call">
              <div className="icon">
                <img src={icon} alt="icon" />
              </div>
              <div className="call-text">
                <p>Call Us Directly</p>
                <h6>+91 8010201080</h6>
              </div>
            </div>
          </a>
        </div>
      </div>
    </form>
  );
};

export default ContactForm;
