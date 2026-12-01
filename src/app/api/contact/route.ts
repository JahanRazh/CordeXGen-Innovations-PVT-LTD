import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import {
  buildClientConfirmationHtml,
  buildTeamInquiryHtml,
} from "@/lib/emailTemplates";

interface ContactPayload {
  name?: string;
  email?: string;
  service?: string;
  message?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const name = body.name?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const service = body.service?.trim() || "General Inquiry";
    const message = body.message?.trim() ?? "";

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

    const smtpHost = process.env.SMTP_HOST || "smtp.gmail.com";
    const smtpPort = Number(process.env.SMTP_PORT || 465);
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const toEmail = process.env.CONTACT_TO_EMAIL || smtpUser;

    if (!smtpUser || !smtpPass || !toEmail) {
      return NextResponse.json(
        {
          error:
            "Email service is not configured yet. Please set SMTP_USER and SMTP_PASS in your environment variables.",
        },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const submittedAt = new Date().toLocaleString("en-US", {
      dateStyle: "medium",
      timeStyle: "short",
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

    // Send confirmation receipt to the client (non-blocking if it fails)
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

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Failed to send contact email:", error);
    return NextResponse.json(
      { error: "Failed to send inquiry. Please try again later." },
      { status: 500 }
    );
  }
}
