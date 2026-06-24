"use client";

import { useState } from "react";
import Link from "next/link";
import { submitContactInquiry } from "@/features/contact/services/contact.service";
import { useSiteSettings } from "@/shared/state/SiteSettingsProvider";

export default function EventEnquiryForm({ upcoming = [], showContactLink = true }) {
  const contact = useSiteSettings();
  const [status, setStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");
    setSuccessMessage("");

    const form = e.currentTarget;
    const formData = new FormData(form);
    const eventInterest = formData.get("eventInterest");
    const eventDate = formData.get("eventDate");
    const guestCount = formData.get("guestCount");
    const extra = formData.get("message");

    const messageParts = [
      eventInterest ? `Event interest: ${eventInterest}` : null,
      eventDate ? `Preferred date: ${eventDate}` : null,
      guestCount ? `Expected guests: ${guestCount}` : null,
      extra ? `Details: ${extra}` : null,
    ].filter(Boolean);

    const payload = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone") || null,
      subject: formData.get("subject") || "Event enquiry at Avinash Magneto The Mall",
      inquiry_type: "events",
      message: messageParts.join("\n"),
    };

    try {
      const data = await submitContactInquiry(payload);
      setStatus("sent");
      setSuccessMessage(
        data?.message || "Thank you — our events team will get back to you shortly."
      );
      form.reset();
      window.setTimeout(() => {
        setStatus("idle");
        setSuccessMessage("");
      }, 8000);
    } catch (error) {
      setStatus("error");
      setErrorMessage(error.message || "Could not send your enquiry. Please try again.");
    }
  }

  return (
    <div className="event-enquiry-form-wrap">
      <form className="contact-form event-enquiry-form" onSubmit={handleSubmit} noValidate>
        <p className="events-enquire-form-steps" aria-hidden="true">
          <span className="is-on">1 · You</span>
          <span>2 · Event</span>
          <span>3 · Details</span>
        </p>

        <fieldset className="events-enquire-form-group">
          <legend>Your details</legend>
          <div className="contact-form-row contact-form-row--pair">
            <label className="contact-field">
              <span>Full name</span>
              <input type="text" name="name" required autoComplete="name" placeholder="Your name" />
            </label>
            <label className="contact-field">
              <span>Email</span>
              <input type="email" name="email" required autoComplete="email" placeholder="you@example.com" />
            </label>
          </div>
          <label className="contact-field">
            <span>Phone</span>
            <input type="tel" name="phone" autoComplete="tel" placeholder="Mobile number" />
          </label>
        </fieldset>

        <fieldset className="events-enquire-form-group">
          <legend>Event preferences</legend>
          <div className="contact-form-row contact-form-row--pair">
          <label className="contact-field">
            <span>Event of interest</span>
            <select name="eventInterest" className="contact-select" defaultValue="">
              <option value="" disabled>
                Select an event
              </option>
              {upcoming.map((evt) => (
                <option key={evt.id || evt.title} value={evt.title}>
                  {evt.title}
                </option>
              ))}
              <option value="Brand activation / partnership">Brand activation / partnership</option>
              <option value="Private celebration">Private celebration</option>
              <option value="Other event enquiry">Other event enquiry</option>
            </select>
          </label>
          </div>

          <div className="contact-form-row contact-form-row--pair">
          <label className="contact-field">
            <span>Preferred date</span>
            <input type="date" name="eventDate" />
          </label>
          <label className="contact-field">
            <span>Expected guests</span>
            <input type="number" name="guestCount" min="1" placeholder="e.g. 50" />
          </label>
          </div>
        </fieldset>

        <fieldset className="events-enquire-form-group">
          <legend>Your brief</legend>
          <label className="contact-field">
            <span>Subject</span>
            <input
              type="text"
              name="subject"
              maxLength={200}
              placeholder="Exhibitions, brand meet-up, mall activation…"
            />
          </label>

          <label className="contact-field">
            <span>Tell us about your event</span>
            <textarea
              name="message"
              rows={5}
              placeholder="Share timing, space needs, branding, or any questions for our events team."
            />
          </label>
        </fieldset>

        <div className="event-enquiry-form__actions">
          <button type="submit" className="event-enquiry-form__submit" disabled={status === "submitting"}>
            {status === "submitting" ? "Sending…" : "Send event enquiry"}
          </button>
          {showContactLink ? (
            <p className="event-enquiry-form__note">
              Prefer to call?{" "}
              <a href={`tel:${contact.phoneTel}`}>{contact.phoneDisplay}</a>
              {" · "}
              <Link href="/contact">General contact</Link>
            </p>
          ) : null}
        </div>

        {status === "sent" && successMessage ? (
          <p className="event-enquiry-form__success" role="status">
            {successMessage}
          </p>
        ) : null}
        {status === "error" && (
          <p className="event-enquiry-form__error" role="alert">
            {errorMessage}
          </p>
        )}
      </form>
    </div>
  );
}
