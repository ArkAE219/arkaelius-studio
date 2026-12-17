import { NextResponse } from "next/server";
import { Resend } from "resend";
import { STUDIO_CONTACT } from "@/data/seed";
import { createEnquiry } from "@/lib/db";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { contactFormSchema } from "@/lib/validation";

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export async function POST(req: Request) {
  try {
    const ip = getClientIp(req);
    const limit = checkRateLimit("contact", ip, 5, 10 * 60 * 1000);

    if (!limit.allowed) {
      return NextResponse.json(
        {
          success: false,
          error: `Too many requests. Please wait ${limit.retryAfterSeconds} seconds before trying again.`,
        },
        {
          status: 429,
          headers: { "Retry-After": String(limit.retryAfterSeconds) },
        }
      );
    }

    let body: unknown;
    try {
      body = await req.json();
    } catch {
      return NextResponse.json(
        { success: false, error: "Invalid request payload." },
        { status: 400 }
      );
    }

    const parsed = contactFormSchema.safeParse(body);

    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (typeof key === "string" && !fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }

      return NextResponse.json(
        {
          success: false,
          error:
            parsed.error.issues[0]?.message ??
            "Please check the highlighted fields and try again.",
          fieldErrors,
        },
        { status: 400 }
      );
    }

    const {
      name,
      email,
      company,
      serviceRequired,
      budgetRange,
      description,
      website,
    } = parsed.data;

    // Honeypot triggered: pretend success without storing or emailing
    if (website && website.trim().length > 0) {
      return NextResponse.json({ success: true });
    }

    let enquirySaved = false;
    try {
      const dbResult = await createEnquiry({
        name,
        email,
        company: company || "",
        serviceRequired,
        budgetRange,
        description,
      });
      enquirySaved = dbResult.saved;
    } catch (dbError) {
      console.error("Enquiry persistence error:", dbError);
    }

    const resendKey = process.env.RESEND_API_KEY?.trim();
    let emailSent = false;

    if (resendKey) {
      const resend = new Resend(resendKey);
      const fromEmail =
        process.env.RESEND_FROM_EMAIL?.trim() ||
        "ArkAelius Studio <onboarding@resend.dev>";
      const toEmail =
        process.env.CONTACT_TO_EMAIL?.trim() || STUDIO_CONTACT.email;

      const { error: resendError } = await resend.emails.send({
        from: fromEmail,
        to: toEmail,
        replyTo: email,
        subject: `New Project Inquiry: ${name} (${serviceRequired})`,
        html: `
          <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #09090b; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #e4e4e7; border-radius: 12px;">
            <p style="font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase; color: #4338ca; margin: 0 0 8px;">ArkAelius Studio — Project Inquiry</p>
            <h2 style="font-size: 20px; margin: 0 0 20px;">New Inquiry from ${escapeHtml(name)}</h2>
            <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
              <tr><td style="padding: 8px 0; color: #71717a; width: 140px;">Name</td><td style="padding: 8px 0; font-weight: 600;">${escapeHtml(name)}</td></tr>
              <tr><td style="padding: 8px 0; color: #71717a;">Email</td><td style="padding: 8px 0;">${escapeHtml(email)}</td></tr>
              <tr><td style="padding: 8px 0; color: #71717a;">Company</td><td style="padding: 8px 0;">${escapeHtml(company || "Not provided")}</td></tr>
              <tr><td style="padding: 8px 0; color: #71717a;">Service</td><td style="padding: 8px 0; font-weight: 600;">${escapeHtml(serviceRequired)}</td></tr>
              <tr><td style="padding: 8px 0; color: #71717a;">Budget Range</td><td style="padding: 8px 0;">${escapeHtml(budgetRange)}</td></tr>
            </table>
            <div style="margin-top: 20px; padding-top: 16px; border-top: 1px solid #e4e4e7;">
              <p style="font-size: 12px; text-transform: uppercase; letter-spacing: 0.08em; color: #71717a; margin: 0 0 8px;">Project Description</p>
              <p style="font-size: 14px; line-height: 1.6; margin: 0;">${escapeHtml(description).replace(/\n/g, "<br />")}</p>
            </div>
          </div>
        `,
      });

      if (resendError) {
        console.error("Resend delivery error:", resendError);
        if (!enquirySaved) {
          return NextResponse.json(
            {
              success: false,
              error:
                "We could not deliver your inquiry right now. Please email arkaeliusstudio@gmail.com directly.",
            },
            { status: 502 }
          );
        }
      } else {
        emailSent = true;
      }
    }

    if (!emailSent && !enquirySaved) {
      return NextResponse.json(
        {
          success: false,
          error:
            "Contact delivery is not configured yet. Please reach out directly at arkaeliusstudio@gmail.com.",
        },
        { status: 503 }
      );
    }

    return NextResponse.json({
      success: true,
      emailSent,
      savedToDatabase: enquirySaved,
    });
  } catch (error) {
    console.error("Contact route error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "An unexpected error occurred. Please try again later.",
      },
      { status: 500 }
    );
  }
}
