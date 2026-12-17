import React, { useEffect, useState } from "react";
import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../sections/Footer/Footer";
import ServicesData from "../../sections/Services/ServiceData";
import { BACKEND_URL } from "../../config";
import "./BookAppointment.scss";

const buildImageUrl = (imgPath, originUrl) => {
  if (!imgPath || typeof imgPath !== "string") return "";
  if (imgPath.startsWith("http://") || imgPath.startsWith("https://")) {
    return imgPath;
  }
  return `${originUrl}${imgPath.startsWith("/") ? "" : "/"}${imgPath}`;
};

const getTodayStr = () => {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
};

// Parse start time (e.g. "12:30 PM - 01:00 PM" -> 750 mins) to hide past slots for today
const parseStartMinutes = (label) => {
  if (!label || typeof label !== "string") return null;
  const match = label.match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i);
  if (!match) return null;
  let hours = parseInt(match[1], 10);
  const mins = parseInt(match[2], 10);
  const period = match[3].toUpperCase();
  if (period === "PM" && hours !== 12) hours += 12;
  if (period === "AM" && hours === 12) hours = 0;
  return hours * 60 + mins;
};

const getUpcomingDays = (count = 7) => {
  const days = [];
  const base = new Date();
  for (let i = 0; i < count; i++) {
    const d = new Date(base);
    d.setDate(base.getDate() + i);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    days.push({
      value: `${y}-${m}-${day}`,
      dayName:
        i === 0 ? "Today"
        : i === 1 ? "Tomorrow"
        : d.toLocaleDateString("en-US", { weekday: "short" }),
      dateNum: d.getDate(),
      month: d.toLocaleDateString("en-US", { month: "short" }),
    });
  }
  return days;
};

const BookAppointment = () => {
  const [services, setServices] = useState(
    ServicesData.map((s, idx) => ({
      id: `fallback-${idx}`,
      title: s.title,
      image: s.icon,
    })),
  );
  const [selectedServices, setSelectedServices] = useState([]);
  const [timeSlots, setTimeSlots] = useState([]);
  const [slotsLoading, setSlotsLoading] = useState(true);
  const [slotsError, setSlotsError] = useState("");
  const [selectedDate, setSelectedDate] = useState(getTodayStr());
  const [selectedSlot, setSelectedSlot] = useState(null);

  const [patientName, setPatientName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [email, setEmail] = useState("");
  const [problem, setProblem] = useState("");
  const [photos, setPhotos] = useState([]); // [{ file, preview }]

  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState(null);

  const upcomingDays = getUpcomingDays(7);

  // Load services from /admin/image-guides
  useEffect(() => {
    const controller = new AbortController();
    const originUrl = BACKEND_URL.replace(/\/api\/?$/, "");

    const loadServices = async () => {
      try {
        const res = await fetch(`${BACKEND_URL}/admin/image-guides`, {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = await res.json();
        const list = Array.isArray(json?.data) ? json.data : [];

        if (list.length > 0) {
          const mapped = list.map((item, idx) => {
            const firstImg =
              Array.isArray(item.images) && item.images.length > 0 ?
                buildImageUrl(item.images[0], originUrl)
              : "";
            return {
              id: item.id || item._id || String(idx),
              title: item.title || "Dental Service",
              image: firstImg,
            };
          });
          setServices(mapped);
        }
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error("Failed to load services for booking:", err);
        }
      }
    };

    loadServices();
    return () => controller.abort();
  }, []);

  // Load time slots dynamically from DB (/admin/slots)
  useEffect(() => {
    const controller = new AbortController();
    setSlotsLoading(true);
    setSlotsError("");

    const loadSlots = async () => {
      try {
        const res = await fetch(`${BACKEND_URL}/admin/slots`, {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const json = await res.json();
        const list =
          Array.isArray(json?.data) ? json.data
          : Array.isArray(json?.slots) ? json.slots
          : [];

        const mapped = list
          .map((slot, idx) => {
            const label =
              slot.label ||
              slot.timeSlot ||
              slot.time ||
              (slot.startTime && slot.endTime ?
                `${slot.startTime} - ${slot.endTime}`
              : "");
            return {
              id: String(slot.id || slot._id || idx + 1),
              label,
              session: slot.session || "Available Slots",
            };
          })
          .filter((s) => s.label);

        setTimeSlots(mapped);
      } catch (err) {
        if (err.name !== "AbortError") {
          console.error("Failed to load slots:", err);
          setSlotsError("Could not load time slots from server.");
        }
      } finally {
        setSlotsLoading(false);
      }
    };

    loadSlots();
    return () => controller.abort();
  }, []);

  // Clean up object URLs on unmount
  useEffect(() => {
    return () => {
      photos.forEach((p) => URL.revokeObjectURL(p.preview));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggleService = (service) => {
    setSelectedServices((prev) => {
      const exists = prev.some((s) => s.id === service.id);
      if (exists) {
        return prev.filter((s) => s.id !== service.id);
      }
      return [...prev, service];
    });
  };

  const handlePhotoChange = (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    const newItems = files.map((file) => ({
      file,
      preview: URL.createObjectURL(file),
    }));
    setPhotos((prev) => [...prev, ...newItems]);
    e.target.value = "";
  };

  const removePhoto = (index) => {
    setPhotos((prev) => {
      const target = prev[index];
      if (target) URL.revokeObjectURL(target.preview);
      return prev.filter((_, i) => i !== index);
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);

    if (selectedServices.length === 0) {
      setStatus({
        type: "error",
        text: "Please select at least one service or dental concern.",
      });
      return;
    }

    if (!selectedDate || !selectedSlot) {
      setStatus({
        type: "error",
        text: "Please choose both a preferred date and time slot.",
      });
      return;
    }

    setSubmitting(true);

    try {
      const formData = new FormData();
      formData.append("patientName", patientName.trim());
      formData.append("phoneNumber", phoneNumber.trim());
      formData.append("email", email.trim());
      formData.append("date", selectedDate);
      formData.append("timeSlot", selectedSlot.label);
      formData.append("time_slot_id", selectedSlot.id);
      formData.append(
        "services",
        JSON.stringify(selectedServices.map((s) => s.title)),
      );
      formData.append(
        "serviceIds",
        JSON.stringify(selectedServices.map((s) => s.id)),
      );
      formData.append("problem", problem.trim());
      formData.append("description", problem.trim());

      photos.forEach((p) => {
        formData.append("photos", p.file);
      });

      const res = await fetch(`${BACKEND_URL}/appointments/book`, {
        method: "POST",
        body: formData,
      });

      const json = await res.json().catch(() => ({}));
      if (!res.ok || json?.success === false) {
        throw new Error(json?.message || `Booking failed (${res.status})`);
      }

      setStatus({
        type: "success",
        text:
          json?.message ||
          "Your appointment request has been booked successfully! Our clinic will confirm shortly.",
      });

      // Reset form
      setSelectedServices([]);
      setSelectedSlot(null);
      setPatientName("");
      setPhoneNumber("");
      setEmail("");
      setProblem("");
      photos.forEach((p) => URL.revokeObjectURL(p.preview));
      setPhotos([]);
    } catch (err) {
      setStatus({
        type: "error",
        text:
          err.message ||
          "Could not submit your appointment right now. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const isToday = selectedDate === getTodayStr();
  const now = new Date();
  const nowMinutes = now.getHours() * 60 + now.getMinutes();

  const availableSlots =
    isToday ?
      timeSlots.filter((slot) => {
        const startMins = parseStartMinutes(slot.label);
        return startMins === null || startMins > nowMinutes;
      })
    : timeSlots;

  // Clear selected slot if switching to today makes it no longer available
  useEffect(() => {
    if (
      selectedSlot &&
      !availableSlots.some((s) => s.id === selectedSlot.id)
    ) {
      setSelectedSlot(null);
    }
  }, [selectedDate, availableSlots, selectedSlot]);

  // Group available slots dynamically by session (Morning, Afternoon, Evening, etc.)
  const sessionGroups = availableSlots.reduce((acc, slot) => {
    const key = slot.session || "Available Slots";
    if (!acc[key]) acc[key] = [];
    acc[key].push(slot);
    return acc;
  }, {});
  const sessionEntries = Object.entries(sessionGroups);

  const hasSelectedService = selectedServices.length > 0;

  return (
    <>
      <Navbar />

      <section className="book-appointment-page">
        <div className="book-hero">
          <div className="container">
            <span className="book-eyebrow">Online Appointment Booking</span>
            <h1>Book Your Dental Visit</h1>
            <p>
              Select your dental concern, pick a convenient date and 30-minute
              slot, and share details or photos so our specialists are ready for
              you.
            </p>
          </div>
        </div>

        <div className="container">
          <form className="booking-wrapper" onSubmit={handleSubmit}>
            {/* STEP 1: Select Services / Diseases */}
            <div className="booking-step-card">
              <div className="step-header">
                <div className="step-badge">1</div>
                <div className="step-title-group">
                  <h2>Select Service / Dental Concern</h2>
                  <p>
                    Tap one or multiple services below to continue to date &amp;
                    time selection.
                  </p>
                </div>
                {hasSelectedService && (
                  <span className="selected-pill">
                    {selectedServices.length} Selected
                  </span>
                )}
              </div>

              <div className="service-pick-grid">
                {services.map((service) => {
                  const isSelected = selectedServices.some(
                    (s) => s.id === service.id,
                  );
                  return (
                    <button
                      type="button"
                      key={service.id}
                      className={`service-pick-card ${isSelected ? "selected" : ""}`}
                      onClick={() => toggleService(service)}>
                      <div className="service-pick-check" aria-hidden="true">
                        {isSelected ? "✓" : "+"}
                      </div>
                      <div className="service-pick-img">
                        {service.image ? (
                          <img
                            src={service.image}
                            alt={service.title}
                            loading="lazy"
                          />
                        ) : (
                          <div className="service-pick-placeholder">
                            {service.title.charAt(0)}
                          </div>
                        )}
                      </div>
                      <span className="service-pick-title">
                        {service.title}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* STEP 2: Opens once at least one service is selected */}
            {hasSelectedService && (
              <>
                <div className="booking-step-card step-animate">
                  <div className="step-header">
                    <div className="step-badge">2</div>
                    <div className="step-title-group">
                      <h2>Select Date &amp; Time Slot</h2>
                      <p>
                        Choose your preferred date and an available 30-minute
                        appointment slot.
                      </p>
                    </div>
                  </div>

                  {/* Quick Date Strip + Calendar Input */}
                  <div className="date-picker-row">
                    <div className="quick-dates">
                      {upcomingDays.map((d) => (
                        <button
                          type="button"
                          key={d.value}
                          className={`date-chip ${selectedDate === d.value ? "active" : ""}`}
                          onClick={() => setSelectedDate(d.value)}>
                          <span className="day-name">{d.dayName}</span>
                          <strong className="day-num">{d.dateNum}</strong>
                          <span className="day-month">{d.month}</span>
                        </button>
                      ))}
                    </div>

                    <div className="custom-date-box">
                      <label htmlFor="appointmentDate">Or pick a date</label>
                      <input
                        id="appointmentDate"
                        type="date"
                        className="form-control"
                        min={getTodayStr()}
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  {/* Slots loading / error / empty / dynamic session groups */}
                  {slotsLoading ? (
                    <p className="text-muted mb-0">Loading available time slots...</p>
                  ) : slotsError ? (
                    <div className="booking-status-alert error">{slotsError}</div>
                  ) : availableSlots.length === 0 ? (
                    <div className="booking-status-alert error">
                      No time slots left for today. Please select tomorrow or
                      another date.
                    </div>
                  ) : (
                    sessionEntries.map(([sessionName, slots]) => (
                      <div className="slot-group" key={sessionName}>
                        <h3 className="slot-group-title">
                          {sessionName} Session
                        </h3>
                        <div className="slot-grid">
                          {slots.map((slot) => (
                            <button
                              type="button"
                              key={slot.id}
                              className={`slot-btn ${selectedSlot?.id === slot.id ? "active" : ""}`}
                              onClick={() => setSelectedSlot(slot)}>
                              {slot.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))
                  )}
                </div>

                {/* STEP 3: Problem Description, Photos & Patient Info */}
                <div className="booking-step-card step-animate">
                  <div className="step-header">
                    <div className="step-badge">3</div>
                    <div className="step-title-group">
                      <h2>Describe Your Problem &amp; Upload Photos</h2>
                      <p>
                        Share your contact details, symptoms, and any helpful
                        photos (multiple images supported).
                      </p>
                    </div>
                  </div>

                  <div className="row g-3">
                    <div className="col-md-4">
                      <label className="field-label" htmlFor="patientName">
                        Full Name *
                      </label>
                      <input
                        id="patientName"
                        type="text"
                        className="form-control booking-input"
                        placeholder="Enter your full name"
                        value={patientName}
                        onChange={(e) => setPatientName(e.target.value)}
                        required
                      />
                    </div>
                    <div className="col-md-4">
                      <label className="field-label" htmlFor="patientPhone">
                        Phone Number *
                      </label>
                      <input
                        id="patientPhone"
                        type="tel"
                        className="form-control booking-input"
                        placeholder="e.g. 9876543210"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        required
                      />
                    </div>
                    <div className="col-md-4">
                      <label className="field-label" htmlFor="patientEmail">
                        Email Address
                      </label>
                      <input
                        id="patientEmail"
                        type="email"
                        className="form-control booking-input"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>

                    <div className="col-12">
                      <label className="field-label" htmlFor="problemDesc">
                        Describe Your Problem *
                      </label>
                      <textarea
                        id="problemDesc"
                        rows="4"
                        className="form-control booking-input"
                        placeholder="Tell us about your pain, sensitivity, swelling, or treatment goal..."
                        value={problem}
                        onChange={(e) => setProblem(e.target.value)}
                        required
                      />
                    </div>

                    <div className="col-12">
                      <label className="field-label">
                        Upload Photos (Optional — Multiple Allowed)
                      </label>
                      <label className="photo-upload-zone">
                        <input
                          type="file"
                          accept="image/*"
                          multiple
                          onChange={handlePhotoChange}
                        />
                        <div className="upload-icon">+</div>
                        <div className="upload-copy">
                          <strong>Click to upload dental / X-ray photos</strong>
                          <span>PNG, JPG, WEBP — select multiple images</span>
                        </div>
                      </label>

                      {photos.length > 0 && (
                        <div className="photo-preview-grid">
                          {photos.map((item, idx) => (
                            <div className="photo-preview-item" key={item.preview}>
                              <img
                                src={item.preview}
                                alt={`Upload ${idx + 1}`}
                              />
                              <button
                                type="button"
                                className="remove-photo-btn"
                                onClick={() => removePhoto(idx)}
                                aria-label="Remove photo">
                                &times;
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Summary & Submit */}
                <div className="booking-summary-bar step-animate">
                  <div className="summary-details">
                    <div>
                      <span>Services:</span>{" "}
                      <strong>
                        {selectedServices.map((s) => s.title).join(", ")}
                      </strong>
                    </div>
                    <div>
                      <span>Schedule:</span>{" "}
                      <strong>
                        {selectedDate}
                        {selectedSlot ? ` · ${selectedSlot.label}` : " · Select a time slot"}
                      </strong>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="booking-submit-btn"
                    disabled={submitting}>
                    {submitting ? "Booking..." : "Confirm Appointment →"}
                  </button>
                </div>
              </>
            )}

            {status && (
              <div className={`booking-status-alert ${status.type}`}>
                {status.text}
              </div>
            )}
          </form>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default BookAppointment;
