import { isIP } from "node:net";
import { validateEnquiry } from "../../lib/enquiry";
import { notify, saveEnquiry, takeRequest } from "../../lib/enquiry-store";

const limit = 20_000;
const fail = (message: string, status: number) => Response.json({ message }, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const url = new URL(request.url);
  const host = request.headers.get("host") || url.host;
  const configured = process.env.NEXT_PUBLIC_SITE_URL;
  const allowed = configured ? new URL(configured).origin : url.protocol + "//" + host;
  if (origin && origin !== allowed) return fail("Submit enquiries from the Kings Walker website.", 403);
  if (request.headers.get("sec-fetch-site") === "cross-site") return fail("Submit enquiries from the Kings Walker website.", 403);
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json") return fail("Unsupported request format.", 415);

  const reader = request.body?.getReader();
  if (!reader) return fail("The enquiry is empty.", 400);
  const decoder = new TextDecoder();
  let raw = "";
  let size = 0;
  let input: unknown;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > limit) { await reader.cancel(); return fail("The enquiry is too large.", 413); }
      raw += decoder.decode(value, { stream: true });
    }
    input = JSON.parse(raw + decoder.decode());
  } catch {
    return fail("The enquiry could not be read.", 400);
  }

  try {
    const proxyHeader = process.env.ENQUIRY_TRUSTED_IP_HEADER;
    const ip = proxyHeader ? request.headers.get(proxyHeader)?.trim() : undefined;
    if (!takeRequest(ip && isIP(ip) ? ip : "shared")) {
      return Response.json({ message: "Too many enquiries. Please try again in a few minutes." }, { status: 429, headers: { "Retry-After": "600", "Cache-Control": "no-store" } });
    }
    if (input && typeof input === "object" && "website" in input && input.website) return fail("The enquiry could not be accepted.", 400);

    const { values, errors } = validateEnquiry(input);
    if (Object.keys(errors).length) return Response.json({ message: "Review the highlighted fields.", errors }, { status: 422, headers: { "Cache-Control": "no-store" } });

    const { id, duplicate } = saveEnquiry(values);
    if (!duplicate) await notify(id);
    return Response.json({ id }, { status: duplicate ? 200 : 201, headers: { "Cache-Control": "no-store" } });
  } catch {
    console.error("Enquiry storage failed.");
    return fail("We could not save your enquiry. Please try again.", 503);
  }
}
