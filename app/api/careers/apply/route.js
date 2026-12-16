import { careersRequest, validateApplication } from "../../../../lib/careers.mjs";

export const runtime = "nodejs";
export async function POST(request) {
  const respond = (data, status) => Response.json(data, { status, headers: { "Cache-Control": "no-store" } });
  if (request.headers.get("origin") && request.headers.get("origin") !== new URL(request.url).origin) return respond({ error: "Please submit your application from this website." }, 403);
  if (!request.headers.get("content-type")?.includes("application/json")) return respond({ error: "Please send a valid application." }, 415);
  let body;
  try {
    const reader = request.body?.getReader();
    if (!reader) return respond({ error: "Please complete your application." }, 400);
    const chunks = [];
    let size = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 7.2 * 1024 * 1024) { await reader.cancel(); return respond({ error: "Your resume must be no larger than 5 MB." }, 413); }
      chunks.push(value);
    }
    body = JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch { return respond({ error: "Please send a valid application." }, 400); }
  const error = validateApplication(body);
  if (error) return respond({ error }, 422);
  const result = await careersRequest("careers-apply", { method: "POST", body: JSON.stringify(body) });
  if (!result.ok) return respond({ error: result.error }, result.status);
  return respond({ success: true }, 200);
}
