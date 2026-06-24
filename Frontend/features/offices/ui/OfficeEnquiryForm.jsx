"use client";

import { useState } from "react";
import Link from "next/link";
import { submitContactInquiry } from "@/features/contact/services/contact.service";
import { useSiteSettings } from "@/shared/state/SiteSettingsProvider";

/** Matches ContactInquiry admin fields: name, email, phone, subject, message. */
export default function OfficeEnquiryForm() {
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

    const payload = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone") || null,
      subject: formData.get("subject") || "Office & workspace enquiry at Avinash Magneto The Mall",
      inquiry_type: "offices",
      message: formData.get("message"),
    };

    try {
      const data = await submitContactInquiry(payload);
      setStatus("sent");
      setSuccessMessage(
        data?.message ||
          (data?.email_sent
            ? "Thank you — a confirmation email has been sent and our workplace team will be in touch."
            : "Thank you — our workplace team will get back to you shortly.")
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
    <div className="event-enquiry-form-wrap offices-enquiry-form-wrap">
      <form className="contact-form event-enquiry-form offices-enquiry-form" onSubmit={handleSubmit} noValidate>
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
          <legend>Your enquiry</legend>
          <label className="contact-field">
            <span>Subject</span>
            <input
              type="text"
              name="subject"
              maxLength={200}
              placeholder="Leasing, floor plan, walkthrough…"
            />
          </label>
          <label className="contact-field">
            <span>Message</span>
            <textarea
              name="message"
              rows={6}
              required
              placeholder="Tell us about your workspace needs — team size, preferred move-in, fit-out, or questions for our leasing desk."
            />
          </label>
        </fieldset>

        <div className="event-enquiry-form__actions">
          <button type="submit" className="event-enquiry-form__submit" disabled={status === "submitting"}>
            {status === "submitting" ? "Sending…" : "Send office enquiry"}
          </button>
          <p className="event-enquiry-form__note">
            Prefer to call?{" "}
            <a href={`tel:${contact.phoneTel}`}>{contact.phoneDisplay}</a>
            {" · "}
            <Link href="/contact">General contact</Link>
          </p>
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
