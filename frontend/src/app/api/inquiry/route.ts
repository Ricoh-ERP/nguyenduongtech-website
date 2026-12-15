import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { sendEnterpriseInquiryNotification } from "@/src/lib/email/notifications";

const inquirySchema = z.object({
  company_name: z.string().trim().min(1).max(160),
  contact_person: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(254),
  phone: z.string().trim().max(40),
  industry: z.string().trim().max(120),
  inquiry_type: z.enum(["ready-made", "custom-build", "partnership", "other"]),
  project_description: z.string().trim().max(5000),
  budget_range: z.string().trim().min(1).max(80),
});

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid request body." },
      { status: 400 },
    );
  }

  const parsed = inquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        success: false,
        error: "Validation failed.",
        details: parsed.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  const sent = await sendEnterpriseInquiryNotification(parsed.data);
  if (!sent) {
    return NextResponse.json(
      {
        success: false,
        error: "Could not send the inquiry. Please contact us directly.",
      },
      { status: 503 },
    );
  }

  return NextResponse.json(
    { success: true, message: "Your inquiry has been sent." },
    { status: 200 },
  );
}
