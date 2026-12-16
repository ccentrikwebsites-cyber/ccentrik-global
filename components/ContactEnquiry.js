"use client";

import { useState } from "react";

export default function ContactEnquiry({ initial = {} }) {
  const [draft, setDraft] = useState(null);
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  async function send(event) {
    event.preventDefault();
    if (sending) return;
    const fields = new FormData(event.currentTarget);
    const entries = [...fields.entries()].filter(([key, value]) => key !== "faxNumber" && String(value).trim());
    const payload = Object.fromEntries([...fields.entries()].map(([key, value]) => [key === "faxNumber" ? key : key[0].toLowerCase() + key.slice(1), String(value)]));
    setSending(true);
    setStatus("");
    try {
      const response = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const result = await response.json();
      if (!response.ok || result.success !== true) throw new Error("send failed");
      setSent(true);
    } catch {
      // Keep the visitor's text and offer email instead.
      setDraft(entries.map(([key, value]) => `${key}: ${String(value).trim()}`).join("\n\n"));
    } finally {
      setSending(false);
    }
  }
  return <section id="page-details" className="enquiry-section section-shell"><div className="enquiry-intro"><p className="tm-label">For employers</p><h2>Tell us about the people you need.</h2><p>A role to fill, a project to staff or a team to strengthen. Share a little context so we can start with the right conversation.</p><div className="contact-next"><h3>What happens next?</h3><ol><li>Share your hiring brief in the form.</li><li>Our team reviews your requirement.</li><li>We contact you to start the conversation.</li></ol></div><div className="enquiry-direct"><span>Prefer a direct conversation?</span><a href="mailto:reachus@ccentrik.com">reachus@ccentrik.com</a><p>G18, G-Block, Sector 63<br />Noida, Uttar Pradesh 201301</p><a className="office-link" href="https://www.google.com/maps/search/?api=1&query=G18+G+Block+Sector+63+Noida+201301" target="_blank" rel="noreferrer">View office area on map ↗</a></div></div><div className="enquiry-panel"><form className="enquiry-form" onSubmit={send} hidden={sent || draft !== null}><input name="faxNumber" tabIndex={-1} autoComplete="off" aria-hidden="true" hidden />{["companySize", "country", "website"].map(key => initial[key] ? <input key={key} type="hidden" name={key} value={initial[key]} /> : null)}<div className="enquiry-row"><label>Full name<input placeholder="e.g. Sachin Chaudhary" name="Name" autoComplete="name" defaultValue={initial.name || ""} maxLength={160} required /></label><label>Work email<input placeholder="e.g. sachin@company.com" name="Email" type="email" autoComplete="email" defaultValue={initial.email || ""} maxLength={254} required /></label></div><div className="enquiry-row"><label>Company name<input placeholder="e.g. ABC Technologies" name="Company" autoComplete="organization" maxLength={160} required /></label><label>Phone <span>(optional)</span><input name="Phone" placeholder="e.g. +91 98765 43210" type="tel" autoComplete="tel" defaultValue={initial.phone || ""} maxLength={40} /></label></div><div className="enquiry-row"><label>How would you like to hire?<select name="Solution" defaultValue={initial.solution || "Not sure yet"}>{["Not sure yet", "Corporation-to-Corporation", "Contract-to-Hire", "Contractual Staffing", "Permanent Recruitment", "Executive Search", "Staff Augmentation"].map(value => <option key={value}>{value}</option>)}</select></label><label>Industry <span>(optional)</span><input name="Industry" placeholder="e.g. IT, Banking or Retail" defaultValue={initial.industry || ""} maxLength={160} /></label></div><label>Tell us who you need to hire<textarea name="Requirement" rows={5} maxLength={3000} placeholder="e.g. We need 3 React developers in Noida for a 6-month project, starting in January." required /></label><p className="enquiry-form-hint">Not sure which hiring option fits? Choose “Not sure yet”. Name, work email, company and hiring details are required.</p><button className="tm-button dark" type="submit" disabled={sending}>{sending ? "Sending…" : "Send your enquiry"} <span aria-hidden="true">↗</span></button></form>{sent && <div className="enquiry-review" role="status"><p className="tm-label">Enquiry sent</p><h3>Thank you.</h3><p>Our team has your hiring brief and will be in touch.</p></div>}{draft !== null && <div className="enquiry-review"><p className="tm-label" role="alert">Not sent</p><h3>Please email us instead.</h3><p>We could not send your enquiry from the website. Your details are below; send them to reachus@ccentrik.com using your email app.</p><pre>{draft}</pre><a className="tm-button dark" href={`mailto:reachus@ccentrik.com?subject=${encodeURIComponent("Workforce enquiry — Ccentrik Global")}&body=${encodeURIComponent(draft)}`}>Open email app <span aria-hidden="true">↗</span></a><div className="enquiry-review-actions"><button onClick={() => setDraft(null)}>Edit details</button><button onClick={async () => { try { await navigator.clipboard.writeText(draft); setStatus("Enquiry copied. Paste it into an email to reachus@ccentrik.com."); } catch { setStatus("Select and copy the brief above, then paste it into your email."); } }}>Copy enquiry</button></div><p className="enquiry-copy-status" role="status">{status}</p></div>}</div></section>;
}
