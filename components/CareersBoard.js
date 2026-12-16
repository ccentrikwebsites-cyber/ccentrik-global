"use client";

import { useEffect, useRef, useState } from "react";

function readResume(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result).split(",")[1]);
    reader.onerror = () => reject(new Error("Could not read your resume. Choose the file again."));
    reader.readAsDataURL(file);
  });
}

export default function CareersBoard() {
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("");
  const [location, setLocation] = useState("");
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [reload, setReload] = useState(0);
  const [selectedId, setSelectedId] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [success, setSuccess] = useState(false);
  const [applying, setApplying] = useState(null);
  const [fileError, setFileError] = useState("");
  const dialog = useRef(null);
  const applyButton = useRef(null);
  const visible = jobs.filter(job => (!department || job.department === department) && (!location || job.location === location) && `${job.title} ${job.code} ${job.department} ${job.location} ${job.mode} ${job.type} ${job.summary} ${job.skills.join(" ")}`.toLowerCase().includes(search.trim().toLowerCase()));
  const selected = visible.find(job => job.id === selectedId) || visible[0];

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setLoadError("");
    fetch("/api/careers/jobs", { signal: controller.signal, cache: "no-store" })
      .then(async response => { const data = await response.json(); if (!response.ok) throw new Error(data.error || "Unable to load opportunities."); setJobs(data.jobs); })
      .catch(error => { if (error.name !== "AbortError") setLoadError(error.message); })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [reload]);

  useEffect(() => {
    if (!applying) return;
    const element = dialog.current;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    element.showModal();
    return () => {
      element.close();
      document.body.style.overflow = previous;
      applyButton.current?.focus();
    };
  }, [applying]);

  function closeApplication() { if (submitting) return; setApplying(null); setFileError(""); setSubmitError(""); setSuccess(false); }

  async function submitApplication(event) {
    event.preventDefault();
    if (submitting || success) return;
    setSubmitting(true);
    setSubmitError("");
    try {
      const form = new FormData(event.currentTarget);
      const value = name => String(form.get(name) || "").trim();
      const file = form.get("resume");
      if (!(file instanceof File) || !file.size || file.size > 5 * 1024 * 1024 || !/\.(pdf|docx?)$/i.test(file.name)) throw new Error("Choose a PDF, DOC or DOCX resume up to 5 MB.");
      const extension = file.name.split(".").pop().toLowerCase();
      const payload = {
        ...(applying.id ? { jobId: applying.id } : {}),
        personal: { firstName: value("firstName"), lastName: value("lastName"), email: value("email"), mobile: value("mobile"), currentLocation: value("currentLocation") },
        professional: { currentJobTitle: value("currentJobTitle"), currentCompany: value("currentCompany"), totalExperience: value("totalExperience"), noticePeriod: value("noticePeriod"), skills: value("skills").split(",").map(skill => skill.trim()).filter(Boolean) },
        education: [Object.fromEntries(["qualification", "university", "specialization", "year", "grade"].map(key => [key, value(key)]))].filter(item => Object.values(item).some(Boolean)),
        additional: { linkedin: value("linkedin"), portfolio: value("portfolio") },
        resume: { fileName: file.name, mimeType: { pdf: "application/pdf", doc: "application/msword", docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" }[extension], base64: await readResume(file) },
      };
      const response = await fetch("/api/careers/apply", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Your application could not be sent. Please try again.");
      setSuccess(true);
    } catch (error) { setSubmitError(error.message); }
    finally { setSubmitting(false); }
  }

  return <>
    <section className="careers-opportunities" id="opportunities" aria-labelledby="opportunities-title">
      <div className="careers-section-heading"><div><p className="careers-label">Find your next move</p><h2 id="opportunities-title">Explore opportunities</h2></div><p>Different skills. Shared ambition.<br />Start with a role that feels right for you.</p></div>

      <div className="careers-filters">
        <label className="careers-search">Search roles<input type="search" placeholder="Job title, keyword or skill" value={search} onChange={e => setSearch(e.target.value)} /></label>
        <label>Department<select value={department} onChange={e => setDepartment(e.target.value)}><option value="">All departments</option>{[...new Set(jobs.map(job => job.department))].map(item => <option key={item}>{item}</option>)}</select></label>
        <label>Location<select value={location} onChange={e => setLocation(e.target.value)}><option value="">All locations</option>{[...new Set(jobs.map(job => job.location))].map(item => <option key={item}>{item}</option>)}</select></label>
      </div>
      <div className="careers-results-heading"><p role="status">{loading ? "Loading opportunities…" : loadError ? "Opportunities unavailable" : `${visible.length} ${visible.length === 1 ? "open role" : "open roles"}`}</p>{(search || department || location) && <button type="button" className="careers-text-button" onClick={() => { setSearch(""); setDepartment(""); setLocation(""); }}>Clear filters</button>}</div>
      {loading ? <div className="careers-empty" role="status"><p>Finding your next opportunity…</p></div> : loadError ? <div className="careers-empty" role="alert"><h3>We couldn&apos;t load opportunities</h3><p>{loadError}</p><button type="button" className="careers-button" onClick={() => setReload(value => value + 1)}>Try again</button></div> : selected ? <div className="careers-workspace">
        <div className="careers-role-list" aria-label="Open opportunities">{visible.map(job => <button type="button" className={`careers-role ${selected.id === job.id ? "is-selected" : ""}`} key={job.id} onClick={() => setSelectedId(job.id)} aria-pressed={selected.id === job.id} aria-controls="career-role-detail">
          <span className="careers-role-department">{job.department}</span><strong>{job.title}</strong><span>{job.location} / {job.mode}</span><span className="careers-role-bottom"><span>{job.type}</span><span>{job.experience}</span><b aria-hidden="true">↗</b></span>
        </button>)}</div>
        <article className="careers-detail" id="career-role-detail" aria-labelledby="career-role-title">
          <div className="careers-detail-top"><span>{selected.department}</span><span className="careers-sample-tag">Open role</span></div>
          <h3 id="career-role-title">{selected.title}</h3>
          {(selected.code || selected.deadline) && <p className="careers-job-reference">{selected.code}{selected.code && selected.deadline ? " / " : ""}{selected.deadline && <>Apply by <time dateTime={selected.deadline}>{new Date(`${selected.deadline}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" })}</time></>}</p>}
          <dl className="careers-facts"><div><dt>Location</dt><dd>{selected.location}</dd></div><div><dt>Workplace</dt><dd>{selected.mode}</dd></div><div><dt>Experience</dt><dd>{selected.experience}</dd></div><div><dt>Employment</dt><dd>{selected.type}</dd></div></dl>
          <h4>About the role</h4><p>{selected.summary}</p>
          {selected.responsibilities.length > 0 && <><h4>What you&apos;ll do</h4><ul>{selected.responsibilities.map(item => <li key={item}>{item}</li>)}</ul></>}
          {selected.skills.length > 0 && <><h4>Skills you&apos;ll bring</h4><div className="careers-skills">{selected.skills.map(skill => <span key={skill}>{skill}</span>)}</div></>}
          {[["Qualifications", selected.qualifications], ["Preferred skills", selected.preferredSkills], ["Benefits", selected.benefits]].filter(([, items]) => items.length > 0).map(([title, items]) => <div key={title}><h4>{title}</h4><ul>{items.map(item => <li key={item}>{item}</li>)}</ul></div>)}
          <div className="careers-apply-row"><button ref={applyButton} className="careers-button" type="button" onClick={() => setApplying(selected)}>Apply for this role <span aria-hidden="true">↗</span></button><span>Share your profile with our recruitment team</span></div>
        </article>
      </div> : <div className="careers-empty"><h3>{jobs.length ? "No matching roles" : "Your next opportunity may be on its way"}</h3><p>{jobs.length ? "Try another keyword or clear your filters." : "There are no published openings right now. You can still share your profile for future opportunities."}</p>{jobs.length > 0 && <button type="button" className="careers-button" onClick={() => { setSearch(""); setDepartment(""); setLocation(""); }}>Clear filters</button>}</div>}
      <div className="careers-general"><div><h3>Don&apos;t see the right fit?</h3><p>Share your profile for future opportunities.</p></div><button type="button" className="careers-text-button" onClick={event => { applyButton.current = event.currentTarget; setApplying({ title: "General application", location: "Future opportunities", type: "Share your profile" }); }}>Send your profile <span aria-hidden="true">↗</span></button></div>
    </section>
    <dialog ref={dialog} className="careers-dialog" aria-labelledby="application-title" onCancel={e => { e.preventDefault(); closeApplication(); }} onClick={e => { if (e.target === e.currentTarget) closeApplication(); }}>
      {applying && <><div className="careers-dialog-heading"><div><p className="careers-label">{success ? "Application received" : "Your next step"}</p><h2 id="application-title">{applying.title}</h2><p>{applying.location} / {applying.type}</p></div><button type="button" className="careers-close" onClick={closeApplication} aria-label="Close application">×</button></div>
        {success ? <div className="careers-success" role="status"><h3>Thank you for applying.</h3><p>Your application has been received by our recruitment team. If your profile matches, the team will contact you about next steps.</p><button type="button" className="careers-button" onClick={closeApplication}>Back to opportunities</button></div> : <form className="careers-application" onSubmit={submitApplication}>
          <p className="careers-form-note">Tell us a little about yourself. Fields marked * are required.</p>
          <fieldset disabled={submitting}>
          <div className="careers-form-grid">
            <label>First name *<input name="firstName" autoComplete="given-name" pattern={"[A-Za-z .’'\\-]+"} required maxLength={60} title="Use letters, spaces, dots, apostrophes or hyphens." /></label>
            <label>Last name *<input name="lastName" autoComplete="family-name" pattern={"[A-Za-z .’'\\-]+"} required maxLength={60} title="Use letters, spaces, dots, apostrophes or hyphens." /></label>
            <label>Email address *<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
            <label>Phone number *<input name="mobile" type="tel" autoComplete="tel" pattern={"[0-9]{10}|\\+[1-9][0-9]{6,14}"} required maxLength={16} title="Enter a 10-digit Indian number or an international number starting with + and country code." /><small>10-digit Indian number, or include + and country code.</small></label>
            <label>Current location *<input name="currentLocation" autoComplete="address-level2" required maxLength={120} /></label>
            <label>Total experience (years)<input name="totalExperience" type="number" min="0" max="60" step="0.5" /></label>
          </div>
          <label>Resume *<input name="resume" type="file" accept=".pdf,.doc,.docx" required aria-describedby="resume-help resume-error" onChange={e => { const file = e.target.files?.[0]; const invalid = file && (!file.size || file.size > 5 * 1024 * 1024 || !/\.(pdf|docx?)$/i.test(file.name)); e.target.setCustomValidity(invalid ? "Choose a PDF, DOC or DOCX file up to 5 MB." : ""); setFileError(invalid ? "Choose a PDF, DOC or DOCX file up to 5 MB." : ""); }} /><small id="resume-help">PDF, DOC or DOCX, up to 5 MB.</small><small className="careers-field-error" id="resume-error" role="alert">{fileError}</small></label>
          <details className="careers-optional"><summary>Add professional details, education and links <span>Optional</span></summary><div>
            <div className="careers-form-grid"><label>Current job title<input name="currentJobTitle" maxLength={120} /></label><label>Current company<input name="currentCompany" maxLength={120} /></label><label>Notice period (days)<input name="noticePeriod" type="number" min="0" max="365" /></label><label>Key skills<input name="skills" placeholder="React, Node.js, SQL" maxLength={1000} /><small>Separate skills with commas.</small></label></div>
            <h3>Education</h3><div className="careers-form-grid">{[["qualification", "Qualification"], ["university", "University / institution"], ["specialization", "Specialization"], ["year", "Year"], ["grade", "Grade / CGPA"]].map(([name, label]) => <label key={name}>{label}<input name={name} maxLength={120} /></label>)}</div>
            <label>LinkedIn URL<input name="linkedin" type="url" placeholder="https://linkedin.com/in/" maxLength={500} /></label><label>Portfolio URL<input name="portfolio" type="url" placeholder="https://" maxLength={500} /></label>
          </div></details>
          <label className="careers-consent"><input name="consent" type="checkbox" required /><span>I agree to share these details and my resume with Ccentrik&apos;s recruitment team and to be contacted about recruitment opportunities.</span></label>
          </fieldset>
          {submitError && <p className="careers-submit-error" role="alert">{submitError}</p>}
          <button type="submit" className="careers-button" disabled={submitting}>{submitting ? "Sending application…" : "Send application"}</button>
        </form>}</>}
    </dialog>
  </>;
}
