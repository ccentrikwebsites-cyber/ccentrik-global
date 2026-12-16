import "server-only";

const baseURL = "https://krkprggumyglcdsnanvh.supabase.co/functions/v1/";
export const MAX_RESUME_BYTES = 5 * 1024 * 1024;

export async function careersRequest(endpoint, options = {}) {
  const key = process.env.CAREERS_API_KEY;
  if (!key) return { ok: false, status: 503, error: "Recruitment services are temporarily unavailable. Please try again later." };
  try {
    const response = await fetch(`${baseURL}${endpoint}`, {
      ...options,
      headers: { "X-Careers-Api-Key": key, ...(options.body ? { "Content-Type": "application/json" } : {}) },
      cache: "no-store",
      signal: AbortSignal.timeout(25000),
    });
    const data = await response.json();
    if (!response.ok || data?.success === false) {
      // Never forward raw upstream responses, authentication details or PII.
      const fields = data?.error?.fields;
      const fieldNames = fields && typeof fields === "object" ? Object.keys(fields).filter(name => /^(personal\.(firstName|lastName|email|mobile|currentLocation)|resume(\.(fileName|mimeType|base64))?|jobId)$/.test(name)) : [];
      return { ok: false, status: response.status === 422 ? 422 : 503, error: response.status === 422 ? `Please check ${fieldNames.length ? fieldNames.join(", ") : "your application fields and resume"} and try again.` : "Recruitment services are temporarily unavailable. Please try again later." };
    }
    return { ok: true, data };
  } catch {
    return { ok: false, status: 503, error: "Recruitment services could not be reached. Please try again later." };
  }
}

const text = value => typeof value === "string" ? value.trim() : "";
const list = value => Array.isArray(value) ? value.filter(item => typeof item === "string").map(item => item.trim()).filter(Boolean) : text(value).split(/\r?\n/).map(item => item.replace(/^[-•]\s*/, "").trim()).filter(Boolean);

export function normalizeJobs(data) {
  const jobs = data?.data?.jobs ?? data?.jobs ?? (Array.isArray(data) ? data : null);
  if (!Array.isArray(jobs)) throw new Error("Invalid jobs response");
  return jobs.filter(job => job && job.id && (job.title || job.jobTitle)).map(job => ({
    id: String(job.id),
    title: text(job.title || job.jobTitle),
    code: text(job.job_code),
    department: text(job.department) || "General",
    location: text(job.location) || "Location to be confirmed",
    mode: text(job.workMode || job.work_mode) || "See role details",
    type: text(job.employmentType || job.employment_type || job.type) || "See role details",
    experience: /^\d+(\.\d+)?$/.test(String(job.experience ?? "")) ? `${job.experience} years` : text(job.experience || job.experienceRange || job.experience_range) || "See role details",
    summary: text(job.description || job.summary),
    responsibilities: list(job.responsibilities),
    skills: list(job.skills || job.requiredSkills || job.required_skills),
    qualifications: list(job.qualifications),
    benefits: list(job.benefits),
    preferredSkills: list(job.preferred_skills),
    deadline: /^\d{4}-\d{2}-\d{2}$/.test(text(job.deadline)) ? job.deadline : "",
  }));
}

export function validateApplication(body) {
  const personal = body?.personal;
  if (!personal || typeof personal !== "object") return "Please complete your personal details.";
  for (const field of ["firstName", "lastName"]) {
    if (!/^[A-Za-z .’'\-]{1,60}$/.test(text(personal[field]))) return `Please check your ${field === "firstName" ? "first" : "last"} name.`;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text(personal.email)) || personal.email.length > 254) return "Please enter a valid email address.";
  if (!/^(?:[0-9]{10}|\+[1-9][0-9]{6,14})$/.test(text(personal.mobile))) return "Please enter a 10-digit Indian phone number or an international number with + and country code.";
  if (!text(personal.currentLocation) || personal.currentLocation.length > 120) return "Please enter your current location (up to 120 characters).";
  const resume = body.resume;
  if (!resume || !text(resume.fileName) || resume.fileName.length > 255) return "Please choose a resume file.";
  const ext = resume.fileName.split(".").pop().toLowerCase();
  const mime = { pdf: "application/pdf", doc: "application/msword", docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" }[ext];
  if (!mime || resume.mimeType !== mime) return "Please choose a PDF, DOC or DOCX resume.";
  if (typeof resume.base64 !== "string" || resume.base64.length % 4 !== 0 || !/^[A-Za-z0-9+/]*={0,2}$/.test(resume.base64)) return "Your resume could not be read. Please choose it again.";
  const bytes = Buffer.from(resume.base64, "base64");
  if (!bytes.length || bytes.length > MAX_RESUME_BYTES) return "Your resume must be no larger than 5 MB.";
  if (ext === "pdf" && bytes.subarray(0, 5).toString() !== "%PDF-" || ext === "docx" && bytes.subarray(0, 2).toString() !== "PK" || ext === "doc" && bytes.subarray(0, 8).toString("hex") !== "d0cf11e0a1b11ae") return "The resume content does not match its file type. Please export and upload it again.";
  if (body.jobId !== undefined && (typeof body.jobId !== "string" || body.jobId.length > 128)) return "Please select a valid role.";
  if (body.professional?.skills !== undefined && (!Array.isArray(body.professional.skills) || body.professional.skills.some(skill => typeof skill !== "string"))) return "Please check your skills.";
  if (body.education !== undefined && (!Array.isArray(body.education) || body.education.some(item => !item || typeof item !== "object" || ["qualification", "university", "specialization", "year", "grade"].some(key => item[key] !== undefined && typeof item[key] !== "string")))) return "Please check your education details.";
  return null;
}
