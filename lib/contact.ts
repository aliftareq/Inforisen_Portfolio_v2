export type ContactFormSource = "home-section" | "contact-page";

export type ContactSubmissionPayload = {
  source: ContactFormSource;
  fullName?: string;
  email: string;
  whatsapp?: string;
  projectDetails: string;
  budget?: string;
  service?: string;
};

export type ContactSubmissionResult =
  | { ok: true }
  | { ok: false; error: string; fieldErrors?: Record<string, string> };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function trimOptional(value: FormDataEntryValue | null): string | undefined {
  if (value == null) return undefined;
  const text = String(value).trim();
  return text.length > 0 ? text : undefined;
}

export function parseContactFormData(
  formData: FormData,
  source: ContactSubmissionPayload["source"],
): ContactSubmissionResult | { ok: true; data: ContactSubmissionPayload } {
  const email = trimOptional(formData.get("email")) ?? "";
  const projectDetails = trimOptional(formData.get("projectDetails")) ?? "";

  const fieldErrors: Record<string, string> = {};

  if (!email) {
    fieldErrors.email = "Email is required.";
  } else if (!EMAIL_PATTERN.test(email)) {
    fieldErrors.email = "Enter a valid email address.";
  }

  if (!projectDetails) {
    fieldErrors.projectDetails = "Project details are required.";
  } else if (projectDetails.length < 10) {
    fieldErrors.projectDetails =
      "Please add a bit more detail (at least 10 characters).";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      ok: false,
      error: "Please fix the highlighted fields.",
      fieldErrors,
    };
  }

  return {
    ok: true,
    data: {
      source,
      email,
      projectDetails,
      fullName: trimOptional(formData.get("fullName")),
      whatsapp: trimOptional(formData.get("whatsapp")),
      budget: trimOptional(formData.get("budget")),
      service: trimOptional(formData.get("service")),
    },
  };
}

export async function sendContactSubmission(
  payload: ContactSubmissionPayload,
): Promise<void> {
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();

  if (webhookUrl) {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...payload,
        submittedAt: new Date().toISOString(),
      }),
    });
    if (!response.ok) {
      throw new Error(`Contact webhook failed (${response.status})`);
    }
    return;
  }

  if (process.env.NODE_ENV === "development") {
    console.info("[contact] submission (no CONTACT_WEBHOOK_URL set)", payload);
  }
}

export async function submitContactForm(
  form: HTMLFormElement,
  source: ContactFormSource,
): Promise<ContactSubmissionResult> {
  const formData = new FormData(form);
  formData.set("source", source);

  let response: Response;
  try {
    response = await fetch("/api/contact", {
      method: "POST",
      body: formData,
    });
  } catch {
    return {
      ok: false,
      error: "Network error. Check your connection and try again.",
    };
  }

  const body = (await response.json()) as ContactSubmissionResult;
  if (!response.ok) {
    return body.ok === false
      ? body
      : { ok: false, error: "Something went wrong. Please try again." };
  }
  return body.ok ? body : { ok: false, error: "Unexpected response." };
}