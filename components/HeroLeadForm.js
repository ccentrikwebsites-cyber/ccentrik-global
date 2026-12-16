"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function HeroLeadForm() {
  const router = useRouter();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const expanded = firstName.trim().length > 0;

  async function handleSubmit(event) {
    event.preventDefault();
    if (sending) return;
    const data = new FormData(event.currentTarget);
    const params = new URLSearchParams({
      name: `${data.get("firstName") || ""} ${data.get("lastName") || ""}`.trim(),
      email: data.get("email") || "",
      companySize: data.get("companySize") || "",
      country: data.get("country") || "",
      website: data.get("website") || "",
      phone: data.get("phone") || "",
    });
    setSending(true);
    setError("");
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(data), formType: "general" }),
      });
      const result = await response.json();
      if (!response.ok || result.success !== true) throw new Error("send failed");
      router.push(`/contact-us?${params.toString()}`);
    } catch {
      setError("We could not confirm your enquiry. Please try again or email reachus@ccentrik.com.");
      setSending(false);
    }
  }

  return (
    <form className={`hero-lead-form${expanded ? " is-expanded" : ""}`} onSubmit={handleSubmit}>
      <div className="hero-form-heading">
        <p>For employers</p>
        <h2>Build your next team.</h2>
        <span>Share the basics. We will take it from there.</span>
      </div>
      <label className="hero-field">
        <span>Work email</span>
        <input type="email" name="email" placeholder="you@company.com" autoComplete="email" maxLength={254} required />
      </label>
      <div className="hero-field-row">
        <label className="hero-field">
          <span>First name</span>
          <input name="firstName" placeholder="First name" autoComplete="given-name" maxLength={80} value={firstName} onChange={(event) => setFirstName(event.target.value)} required />
        </label>
        <label className="hero-field">
          <span>Last name</span>
          <input name="lastName" placeholder="Last name" autoComplete="family-name" maxLength={80} value={lastName} onChange={(event) => setLastName(event.target.value)} required />
        </label>
      </div>
      <div className="hero-form-more" aria-hidden={!expanded}>
        <label className="hero-field hero-field-wide">
          <span>Company size</span>
          <select name="companySize" tabIndex={expanded ? 0 : -1} required={expanded} defaultValue="">
            <option value="" disabled>Select company size</option>
            <option>1-20 people</option><option>21-200 people</option><option>201-1,000 people</option><option>1,000+ people</option>
          </select>
        </label>
        <label className="hero-field hero-field-wide">
          <span>Country</span>
          <select name="country" tabIndex={expanded ? 0 : -1} required={expanded} defaultValue="India">
            <option>India</option><option>United States</option><option>United Kingdom</option><option>United Arab Emirates</option><option>Singapore</option><option>Other</option>
          </select>
        </label>
        <div className="hero-field-row">
          <label className="hero-field"><span>Company website</span><input name="website" placeholder="company.com" tabIndex={expanded ? 0 : -1} /></label>
          <label className="hero-field"><span>Phone number</span><input type="tel" name="phone" placeholder="+91" autoComplete="tel" tabIndex={expanded ? 0 : -1} /></label>
        </div>
      </div>
      <input name="faxNumber" tabIndex={-1} autoComplete="off" aria-hidden="true" hidden />
      {error && <p role="alert">{error}</p>}
      <button className="hero-form-submit" type="submit" disabled={sending}>
        {sending ? "Sending…" : expanded ? "Discuss your hiring needs" : "Continue"} <span aria-hidden="true">&#8599;</span>
      </button>
    </form>
  );
}
