import { careersRequest, normalizeJobs } from "../../../../lib/careers.mjs";

export const dynamic = "force-dynamic";
export async function GET() {
  const result = await careersRequest("careers-jobs?company=Ccentrik+Global");
  const headers = { "Cache-Control": "no-store" };
  if (!result.ok) return Response.json({ error: result.error }, { status: result.status, headers });
  try {
    return Response.json({ jobs: normalizeJobs(result.data) }, { headers });
  } catch {
    return Response.json({ error: "Opportunities could not be loaded. Please try again later." }, { status: 502, headers });
  }
}
