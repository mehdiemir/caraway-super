"use client";

import { useRef, useState } from "react";

const DEFAULT_NOTE = "No obligation. No hidden fees. Free towing included.";

export default function QuoteForm() {
  const formRef = useRef(null);
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState(DEFAULT_NOTE);
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus("submitting");
    setError("");

    try {
      const formData = new FormData(event.currentTarget);
      const payload = Object.fromEntries(formData.entries());

      const response = await fetch("/api/quote", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.message || "Something went wrong.");
      }

      setStatus("success");
      setMessage(data?.message || "Thanks! We'll call you within 15 minutes.");
      formRef.current?.reset();
    } catch (submitError) {
      setStatus("error");
      setError(submitError?.message || "Request failed. Please try again.");
      setMessage(DEFAULT_NOTE);
    }
  };

  const isDisabled = status === "submitting" || status === "success";
  const buttonLabel =
    status === "success"
      ? "Offer Requested"
      : status === "submitting"
      ? "Sending..."
      : "Get Instant Offer";

  return (
    <form className="quote-form" ref={formRef} onSubmit={handleSubmit}>
      <label>
        Full Name
        <input
          type="text"
          name="name"
          placeholder="Your name"
          autoComplete="name"
          required
        />
      </label>
      <label>
        Phone Number
        <input
          type="tel"
          name="phone"
          placeholder="04xx xxx xxx"
          inputMode="tel"
          autoComplete="tel"
          required
        />
      </label>
      <label>
        Suburb
        <input
          type="text"
          name="suburb"
          placeholder="Your suburb"
          autoComplete="address-level2"
          required
        />
      </label>
      <label>
        Vehicle Details
        <textarea
          name="vehicle"
          rows="3"
          placeholder="Year, make, model, condition"
          autoComplete="off"
          required
        ></textarea>
      </label>
      <button className="btn btn-dark" type="submit" disabled={isDisabled}>
        {buttonLabel}
      </button>
      <p className="form-note" role="status" aria-live="polite">
        {message}
      </p>
      {error && <p className="form-error">{error}</p>}
    </form>
  );
}
