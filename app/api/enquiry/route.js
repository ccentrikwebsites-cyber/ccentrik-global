// Server-side proxy to the sales CRM. The API key must never reach the browser.

const CRM_URL = process.env.PLATFORM_API_URL
  || "https://uljlkctbyglaixbhdfft.supabase.co/functions/v1/platform-enquiries/";

const LIMITS = {
  name: 160, firstName: 80, lastName: 80, email: 254, company: 160, phone: 40, solution: 80, industry: 160,
  requirement: 3000, companySize: 40, country: 80, website: 254,
};

const SOLUTIONS = ["Not sure yet", "Corporation-to-Corporation", "Contract-to-Hire", "Contractual Staffing", "Permanent Recruitment", "Executive Search", "Staff Augmentation"];

function toCrmPayload(enquiry, general) {
  const context = {
    company_size: enquiry.companySize,
    country: enquiry.country,
    company_website: enquiry.website,
  };
  if (general) return {
    work_email: enquiry.email,
    first_name: enquiry.firstName,
    last_name: enquiry.lastName,
    phone_number: enquiry.phone,
    ...context,
  };
  return {
    name: enquiry.name,
    work_email: enquiry.email,
    company: enquiry.company,
    phone: enquiry.phone,
    hiring_requirements: enquiry.requirement,
    hiring_solution: enquiry.solution,
    industry: enquiry.industry,
    ...context,
  };
}

function fail(status) {
  return Response.json({ success: false }, { status });
}

export async function POST(request) {
  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object" || Array.isArray(body)) return fail(400);
  if (body.formType !== undefined && !["general", "hiring"].includes(body.formType)) return fail(400);
  const general = body.formType === "general";

  // Honeypot: people never see this field, so a value means a bot.
  if (body.faxNumber) return Response.json({ success: true });

  const enquiry = Object.fromEntries(Object.entries(LIMITS).map(([key, max]) => [
    key, typeof body[key] === "string" ? body[key].trim().slice(0, max) : "",
  ]));
  if (!/^\S+@\S+\.\S+$/.test(enquiry.email)
    || (general ? !enquiry.firstName || !enquiry.lastName
      : !enquiry.name || !enquiry.company || !enquiry.requirement || !SOLUTIONS.includes(enquiry.solution))) {
    return fail(400);
  }

  const apiKey = process.env.PLATFORM_API_KEY;
  if (!apiKey) {
    console.error("Enquiry not sent: PLATFORM_API_KEY is not set.");
    return fail(503);
  }

  try {
    const response = await fetch(`${CRM_URL.replace(/\/+$/, "")}/global${general ? "" : "/hiring-requirements"}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json", "X-Platform-Api-Key": apiKey,
        ...(process.env.PLATFORM_SUPABASE_API_KEY ? { apikey: process.env.PLATFORM_SUPABASE_API_KEY } : {}),
      },
      body: JSON.stringify(toCrmPayload(enquiry, general)),
      signal: AbortSignal.timeout(15000),
    });
    const result = await response.json().catch(() => null);
    if (!response.ok || result?.success !== true || !result?.enquiry_id || result?.platform !== "global") {
      console.error("CRM rejected enquiry or returned invalid confirmation:", response.status);
      return fail(502);
    }
    return Response.json({ success: true });
  } catch (error) {
    console.error("CRM request failed:", error.name);
    return fail(502);
  }
}
