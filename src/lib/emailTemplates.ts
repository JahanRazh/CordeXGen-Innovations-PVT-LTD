interface InquiryTemplateData {
  name: string;
  email: string;
  service: string;
  message: string;
  submittedAt: string;
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function buildTeamInquiryHtml(data: InquiryTemplateData): string {
  const safeName = escapeHtml(data.name);
  const safeEmail = escapeHtml(data.email);
  const safeService = escapeHtml(data.service);
  const safeMessage = escapeHtml(data.message).replace(/\n/g, "<br />");
  const safeDate = escapeHtml(data.submittedAt);
  const replySubject = encodeURIComponent(`Re: Project Inquiry - ${data.service}`);

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>New Project Inquiry - CordeXGen Innovations</title>
</head>
<body style="margin:0;padding:0;background-color:#080B18;font-family:Inter,-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;color:#F4F7FF;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#080B18;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background-color:#10172B;border:1px solid #222D4A;border-radius:16px;overflow:hidden;">
          <!-- Header -->
          <tr>
            <td style="padding:28px 32px;background:linear-gradient(135deg,#0B1124 0%,#151F3A 100%);border-bottom:1px solid #222D4A;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td>
                    <span style="font-size:22px;font-weight:900;letter-spacing:-0.8px;color:#F4F7FF;">Corde<span style="color:#00E5FF;">XGen.</span></span>
                  </td>
                  <td align="right">
                    <span style="display:inline-block;padding:5px 12px;border-radius:999px;background-color:rgba(0,229,255,0.12);border:1px solid rgba(0,229,255,0.35);color:#00E5FF;font-size:10px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase;">
                      New Inquiry
                    </span>
                  </td>
                </tr>
              </table>
              <h1 style="margin:18px 0 6px;font-size:22px;line-height:1.3;font-weight:800;color:#F4F7FF;">
                New Project Inquiry Received
              </h1>
              <p style="margin:0;font-size:13px;color:#9BA9C3;">
                Submitted via the CordeXGen Innovations website contact form.
              </p>
            </td>
          </tr>

          <!-- Client Summary -->
          <tr>
            <td style="padding:28px 32px 12px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#090F20;border:1px solid #1E2945;border-radius:12px;">
                <tr>
                  <td style="padding:16px 20px;border-bottom:1px solid #1A243E;">
                    <div style="font-size:10px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:#9BA9C3;margin-bottom:4px;">Client Name</div>
                    <div style="font-size:15px;font-weight:700;color:#F4F7FF;">${safeName}</div>
                  </td>
                </tr>
                <tr>
                  <td style="padding:16px 20px;border-bottom:1px solid #1A243E;">
                    <div style="font-size:10px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:#9BA9C3;margin-bottom:4px;">Email Address</div>
                    <div style="font-size:14px;font-weight:600;">
                      <a href="mailto:${safeEmail}" style="color:#00E5FF;text-decoration:none;">${safeEmail}</a>
                    </div>
                  </td>
                </tr>
                <tr>
                  <td style="padding:16px 20px;border-bottom:1px solid #1A243E;">
                    <div style="font-size:10px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:#9BA9C3;margin-bottom:6px;">Interested Service</div>
                    <span style="display:inline-block;padding:5px 12px;border-radius:6px;background-color:rgba(102,87,255,0.18);border:1px solid rgba(102,87,255,0.45);color:#D5D0FF;font-size:12px;font-weight:700;">
                      ${safeService}
                    </span>
                  </td>
                </tr>
                <tr>
                  <td style="padding:14px 20px;">
                    <div style="font-size:10px;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;color:#9BA9C3;margin-bottom:4px;">Received</div>
                    <div style="font-size:12px;color:#C8D5F0;">${safeDate}</div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Message Body -->
          <tr>
            <td style="padding:12px 32px 24px;">
              <div style="font-size:11px;font-weight:800;letter-spacing:1.8px;text-transform:uppercase;color:#00E5FF;margin-bottom:10px;">
                Project Details
              </div>
              <div style="background-color:#090F20;border:1px solid #1E2945;border-left:3px solid #00E5FF;border-radius:8px;padding:18px 20px;font-size:14px;line-height:1.75;color:#DCE5F8;">
                ${safeMessage}
              </div>
            </td>
          </tr>

          <!-- CTA -->
          <tr>
            <td style="padding:0 32px 32px;">
              <a href="mailto:${safeEmail}?subject=${replySubject}" style="display:inline-block;padding:13px 24px;border-radius:8px;background:linear-gradient(100deg,#00E5FF,#9180FF);background-color:#00E5FF;color:#080B18;font-size:13px;font-weight:800;text-decoration:none;">
                Reply to ${safeName} ↗
              </a>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:20px 32px;background-color:#070A14;border-top:1px solid #1E2945;font-size:11px;color:#9BA9C3;line-height:1.6;">
              <strong style="color:#F4F7FF;">CordeXGen Innovations (PVT) LTD</strong><br />
              Connecting Ideas. Creating Digital Futures.
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export function buildClientConfirmationHtml(data: InquiryTemplateData): string {
  const safeName = escapeHtml(data.name);
  const safeService = escapeHtml(data.service);
  const safeMessage = escapeHtml(data.message).replace(/\n/g, "<br />");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>We Received Your Inquiry - CordeXGen Innovations</title>
</head>
<body style="margin:0;padding:0;background-color:#080B18;font-family:Inter,-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;color:#F4F7FF;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#080B18;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background-color:#10172B;border:1px solid #222D4A;border-radius:16px;overflow:hidden;">
          <tr>
            <td style="padding:28px 32px;background:linear-gradient(135deg,#0B1124 0%,#151F3A 100%);border-bottom:1px solid #222D4A;">
              <span style="font-size:22px;font-weight:900;letter-spacing:-0.8px;color:#F4F7FF;">Corde<span style="color:#00E5FF;">XGen.</span></span>
              <h1 style="margin:18px 0 6px;font-size:22px;line-height:1.3;font-weight:800;color:#F4F7FF;">
                Thanks for reaching out, ${safeName}.
              </h1>
              <p style="margin:0;font-size:13.5px;color:#9BA9C3;line-height:1.6;">
                We&apos;ve received your project inquiry for <strong style="color:#00E5FF;">${safeService}</strong> and our engineering team will review it shortly.
              </p>
            </td>
          </tr>

          <tr>
            <td style="padding:24px 32px;">
              <div style="font-size:11px;font-weight:800;letter-spacing:1.8px;text-transform:uppercase;color:#00E5FF;margin-bottom:10px;">
                Your Submitted Summary
              </div>
              <div style="background-color:#090F20;border:1px solid #1E2945;border-left:3px solid #6657FF;border-radius:8px;padding:16px 20px;font-size:13.5px;line-height:1.7;color:#DCE5F8;">
                ${safeMessage}
              </div>
              <p style="margin:20px 0 0;font-size:13px;color:#9BA9C3;line-height:1.7;">
                You can reply directly to this email if you&apos;d like to share any additional documents, links, or timeline notes.
              </p>
            </td>
          </tr>

          <tr>
            <td style="padding:20px 32px;background-color:#070A14;border-top:1px solid #1E2945;font-size:11px;color:#9BA9C3;line-height:1.6;">
              <strong style="color:#F4F7FF;">CordeXGen Innovations (PVT) LTD</strong><br />
              Digital Innovation &amp; Engineering Studio · Connecting Ideas. Creating Digital Futures.
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}
