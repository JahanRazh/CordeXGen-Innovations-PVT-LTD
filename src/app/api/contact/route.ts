import { getFirestore } from "firebase-admin/firestore";
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { adminApp } from "@/lib/firebaseAdmin";
import {
  buildClientConfirmationHtml,
  buildTeamInquiryHtml,
} from "@/lib/emailTemplates";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";

interface ContactPayload {
  name?: string;
  email?: string;
  service?: string;
  message?: string;
}

function stripHeaderControlChars(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const limit = checkRateLimit(`contact:${ip}`, 5, 15 * 60 * 1000);
  if (!limit.allowed) {
    return NextResponse.json(
      {
        error: `Too many requests. Please wait ${limit.retryAfterSeconds}s before trying again.`,
      },
      { status: 429 }
    );
  }

  try {
    const body = (await request.json()) as ContactPayload;
    const name = stripHeaderControlChars(body.name ?? "").slice(0, 120);
    const email = stripHeaderControlChars(body.email ?? "").slice(0, 200);
    const service =
      stripHeaderControlChars(body.service ?? "General Inquiry").slice(0, 100) ||
      "General Inquiry";
    const message = (body.message?.trim() ?? "").slice(0, 5000);

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Please fill in your name, email, and project details." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const now = new Date();
    const submittedAt = now.toLocaleString("en-US", {
      dateStyle: "medium",
      timeStyle: "short",
    });

    // 1. Save inquiry to Firebase Firestore
    let savedToFirestore = false;
    try {
      const db = getFirestore(adminApp);
      await db.collection("inquiries").add({
        name,
        email,
        service,
        message,
        status: "new",
        createdAt: now.toISOString(),
      });
      savedToFirestore = true;
    } catch (dbError) {
      console.warn("Could not save inquiry to Firestore:", dbError);
    }

    // 2. Send email notifications if SMTP is configured
    const smtpHost = process.env.SMTP_HOST || "smtp.gmail.com";
    const smtpPort = Number(process.env.SMTP_PORT || 465);
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const toEmail = process.env.CONTACT_TO_EMAIL || smtpUser;

    let emailSent = false;
    if (smtpUser && smtpPass && toEmail) {
      try {
        const transporter = nodemailer.createTransport({
          host: smtpHost,
          port: smtpPort,
          secure: smtpPort === 465,
          auth: {
            user: smtpUser,
            pass: smtpPass,
          },
        });

        const templateData = { name, email, service, message, submittedAt };

        await transporter.sendMail({
          from: `"CordeXGen Website" <${smtpUser}>`,
          to: toEmail,
          replyTo: email,
          subject: `New Project Inquiry — ${service} (${name})`,
          text: `New Project Inquiry\n\nName: ${name}\nEmail: ${email}\nService: ${service}\nReceived: ${submittedAt}\n\nProject Details:\n${message}`,
          html: buildTeamInquiryHtml(templateData),
        });

        emailSent = true;

        try {
          await transporter.sendMail({
            from: `"CordeXGen Innovations" <${smtpUser}>`,
            to: email,
            replyTo: toEmail,
            subject: `We received your inquiry — CordeXGen Innovations`,
            text: `Hi ${name},\n\nThank you for contacting CordeXGen Innovations (PVT) LTD regarding ${service}. We have received your project details and our team will get back to you shortly.\n\nYour message:\n${message}\n\nBest regards,\nCordeXGen Innovations (PVT) LTD`,
            html: buildClientConfirmationHtml(templateData),
          });
        } catch (confirmationError) {
          console.warn(
            "Client confirmation email could not be sent:",
            confirmationError
          );
        }
      } catch (mailError) {
        console.warn("SMTP email delivery failed:", mailError);
      }
    }

    if (!savedToFirestore && !emailSent) {
      return NextResponse.json(
        {
          error:
            "Neither Firestore nor SMTP email is configured yet. Please check your environment variables.",
        },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true, savedToFirestore, emailSent });
  } catch (error) {
    console.error("Failed to process contact inquiry:", error);
    return NextResponse.json(
      { error: "Failed to send inquiry. Please try again later." },
      { status: 500 }
    );
  }
}
