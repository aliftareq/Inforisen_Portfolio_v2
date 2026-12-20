import {
  parseContactFormData,
  sendContactSubmission,
  type ContactFormSource,
} from "@/lib/contact";
import { NextResponse } from "next/server";

const VALID_SOURCES: ContactFormSource[] = [
  "home-section",
  "contact-page",
];

export async function POST(request: Request) {
  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid form data." },
      { status: 400 },
    );
  }

  const sourceRaw = String(formData.get("source") ?? "contact-page");
  const source = VALID_SOURCES.includes(sourceRaw as ContactFormSource)
    ? (sourceRaw as ContactFormSource)
    : "contact-page";

  const parsed = parseContactFormData(formData, source);
  if (!parsed.ok || !("data" in parsed)) {
    return NextResponse.json(
      parsed.ok === false ? parsed : { ok: false, error: "Invalid submission." },
      { status: 400 },
    );
  }

  try {
    await sendContactSubmission(parsed.data);
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error:
          "We could not send your message right now. Please try again or email us directly.",
      },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}