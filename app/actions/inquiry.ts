"use server";

export type InquiryProjectType =
  | "residential"
  | "architect"
  | "sourcing"
  | "other";

export type InquiryState = {
  status: "idle" | "success" | "error";
  message?: string;
  errors?: Partial<Record<string, string>>;
};

const PROJECT_TYPES: InquiryProjectType[] = [
  "residential",
  "architect",
  "sourcing",
  "other",
];

export async function submitInquiry(
  _prev: InquiryState,
  formData: FormData
): Promise<InquiryState> {
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const projectType = String(formData.get("projectType") ?? "").trim();
  const location = String(formData.get("location") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();
  const consent = formData.get("consent");

  const errors: Record<string, string> = {};
  if (!name) errors.name = "Required";
  if (!email) errors.email = "Required";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    errors.email = "Invalid email";
  if (!message || message.length < 12)
    errors.message = "Please add a brief note about the project";
  if (!consent) errors.consent = "Please acknowledge";
  if (!PROJECT_TYPES.includes(projectType as InquiryProjectType))
    errors.projectType = "Select a project type";

  if (Object.keys(errors).length > 0) {
    return { status: "error", errors, message: "Please complete the form." };
  }

  // Studio inbox handler — replace with Sanity write or email service when ready.
  // For now the submission is captured server-side so deployment can monitor logs.
  console.log("[Kayra inquiry]", {
    name,
    email,
    phone,
    projectType,
    location,
    message,
    receivedAt: new Date().toISOString(),
  });

  return {
    status: "success",
    message:
      "Your inquiry has reached the studio. We will respond within a few working days.",
  };
}
