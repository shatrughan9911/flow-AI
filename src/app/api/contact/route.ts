import { NextResponse } from "next/server";
import { z } from "zod";
import { promises as fs } from "fs";
import path from "path";

const contactSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(120, "Full name is too long."),
  businessEmail: z
    .string()
    .trim()
    .email("Please enter a valid business email address.")
    .max(160, "Email address is too long."),
  companyName: z
    .string()
    .trim()
    .min(2, "Please enter your company or organisation name.")
    .max(140, "Company name is too long."),
  serviceRequired: z
    .string()
    .trim()
    .min(2, "Please select the service you are interested in."),
  projectDescription: z
    .string()
    .trim()
    .min(15, "Please describe your project or operational challenge (at least 15 characters).")
    .max(3000, "Project description must be under 3,000 characters."),
});

interface StoredEnquiry {
  id: string;
  submittedAt: string;
  fullName: string;
  businessEmail: string;
  companyName: string;
  serviceRequired: string;
  projectDescription: string;
  deliveryMode: "webhook" | "local_queue_pending_integration";
}

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { ok: false, error: "Invalid JSON request body." },
        { status: 400 }
      );
    }

    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "form");
        if (!fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
      return NextResponse.json(
        {
          ok: false,
          error: "Please correct the highlighted form fields.",
          fieldErrors,
        },
        { status: 400 }
      );
    }

    const webhookUrl = process.env.FLOW_CONTACT_WEBHOOK_URL;
    const enquiryId = `FLW-${Date.now().toString(36).toUpperCase()}`;
    const record: StoredEnquiry = {
      id: enquiryId,
      submittedAt: new Date().toISOString(),
      ...parsed.data,
      deliveryMode: webhookUrl ? "webhook" : "local_queue_pending_integration",
    };

    // If an external webhook URL is configured via environment variable, forward the payload
    if (webhookUrl) {
      const webhookRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record),
      });

      if (!webhookRes.ok) {
        return NextResponse.json(
          {
            ok: false,
            error:
              "Enquiry validation succeeded, but the upstream delivery webhook returned an error. Please retry shortly.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json(
        {
          ok: true,
          id: enquiryId,
          integrationStatus: "delivered",
          message:
            "Thank you. Your project enquiry has been submitted to FLOW AI.",
        },
        { status: 201 }
      );
    }

    // No external mail/CRM transport configured yet: persist locally & report transparent pending-integration status
    const dataDir = path.join(process.cwd(), "data");
    const filePath = path.join(dataDir, "enquiries.json");
    await fs.mkdir(dataDir, { recursive: true });

    let existing: StoredEnquiry[] = [];
    try {
      const raw = await fs.readFile(filePath, "utf-8");
      const json = JSON.parse(raw);
      if (Array.isArray(json)) {
        existing = json;
      }
    } catch {
      existing = [];
    }

    existing.push(record);
    await fs.writeFile(filePath, JSON.stringify(existing, null, 2), "utf-8");

    return NextResponse.json(
      {
        ok: true,
        id: enquiryId,
        integrationStatus: "pending_external_integration",
        message:
          "Enquiry validated and saved locally (Reference " +
          enquiryId +
          "). Note: External email/CRM delivery integration is currently pending configuration in this environment.",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Contact API error:", err);
    return NextResponse.json(
      {
        ok: false,
        error: "An unexpected server error occurred while processing your enquiry.",
      },
      { status: 500 }
    );
  }
}
