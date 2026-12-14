import React from "react";
import "./ContactForm.scss";
import icon from "../../assets/banner/icons/Calling.png";

const ContactForm = () => {
  const navyColor = "#001f45";

  return (
    <form>
      <style>{`
        .appointment-btn {
          background-color: ${navyColor} !important;
          color: #ffffff !important;
          border: 2px solid ${navyColor} !important;
          padding: 12px 24px;
          border-radius: 10px;
          font-weight: 600;
          box-shadow: 0 8px 20px rgba(0, 31, 69, 0.2);
          transition: all 0.3s ease;
        }

        .appointment-btn:hover {
          background-color: #002f66 !important;
          border-color: #002f66 !important;
          color: #ffffff !important;
          transform: translateY(-2px);
          box-shadow: 0 12px 24px rgba(0, 31, 69, 0.3);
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
            <label>Name</label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter your name..."
            />
          </div>
        </div>
        <div className="col-lg-6">
          <div className="form-group">
            <label>E-mail Address</label>
            <input
              type="email"
              className="form-control"
              placeholder="Enter email address..."
            />
          </div>
        </div>
        <div className="col-lg-6">
          <div className="form-group">
            <label>Service</label>
            <select className="form-control">
              <option>Teeth Whitening</option>
              <option>Teeth Whitening</option>
              <option>Teeth Whitening</option>
              <option>Teeth Whitening</option>
            </select>
          </div>
        </div>
        <div className="col-lg-6">
          <div className="form-group">
            <label>Department</label>
            <select className="form-control">
              <option>Select Department</option>
              <option>Select Department</option>
              <option>Select Department</option>
              <option>Select Department</option>
            </select>
          </div>
        </div>
        <div className="col-lg-12">
          <div className="form-group">
            <label htmlFor="exampleFormControlTextarea1">Messages</label>
            <textarea
              id="exampleFormControlTextarea1"
              className="form-control"
              placeholder="Enter your messages..."
              rows="3"></textarea>
          </div>
        </div>

        <div className="col-lg-6">
          <button type="submit" className="btn appointment-btn">
            Book an appointment
          </button>
        </div>
        <div className="col-lg-6">
          <a
            href="tel:034823941232"
            style={{ textDecoration: "none", display: "block" }}>
            <div className="appointment-call">
              <div className="icon">
                <img src={icon} alt="icon" />
              </div>
              <div className="call-text">
                <p>Dental 24H Emergency</p>
                <h6>03 482 394 1232</h6>
              </div>
            </div>
          </a>
        </div>
      </div>
    </form>
  );
};

export default ContactForm;
