import SibApiV3Sdk from "sib-api-v3-sdk";
import { env } from "../config/env.js";
import apiInstance from "../config/brevo.js";

/**
 * Sends a tuition notification email to an eligible tutor.
 *
 * STRICT SECURITY AUDIT:
 * - NEVER includes parent name, phone, email, or house address.
 * - Only includes non-sensitive tuition requirements.
 * - Tutors must click the link and spend FastCoins to unlock parent contacts.
 */
export const sendTuitionAlertMail = async ({
  recipientEmail,
  recipientName = "Tutor",
  tuition,
  unsubscribeToken,
}) => {
  if (!recipientEmail || typeof recipientEmail !== "string") {
    const error = new Error("Invalid recipient email address");
    error.isPermanent = true;
    throw error;
  }

  const frontendUrl = env.FRONTEND_URL ? env.FRONTEND_URL.replace(/\/$/, "") : "http://localhost:5173";
  const tuitionViewUrl = `${frontendUrl}/tuition/${tuition._id}`;
  const unsubscribeUrl = unsubscribeToken
    ? `${frontendUrl}/unsubscribe-alerts?token=${encodeURIComponent(unsubscribeToken)}`
    : `${frontendUrl}/dashboard`;

  const subjects = Array.isArray(tuition.subject)
    ? tuition.subject.join(", ")
    : tuition.subject || "Subject not specified";

  const studentClass = tuition.studentClass || "N/A";
  const board = tuition.board || "General";
  const area = tuition.address?.area || "";
  const city = tuition.address?.city || "";
  const pincode = tuition.address?.pincode || "";
  const teachingMode = tuition.teachingMode
    ? tuition.teachingMode.charAt(0).toUpperCase() + tuition.teachingMode.slice(1)
    : "Flexible";
  const feeText = tuition.fee ? `₹${Number(tuition.fee).toLocaleString("en-IN")}` : "Negotiable";
  const fastCoins = tuition.fastCoins || 50;
  const classesPerWeek = tuition.classesPerWeek ? `${tuition.classesPerWeek} classes/week` : "Flexible schedule";

  const locationSummary = [area, city, pincode ? `PIN: ${pincode}` : ""].filter(Boolean).join(", ") || "Location details in portal";

  const emailSubject = `🎯 New Tuition Alert: Class ${studentClass} (${subjects}) in ${area ? area + ", " : ""}${city || "your area"}`;

  // Plain-text fallback
  const textContent = `
Hello ${recipientName},

A new tuition requirement matching your location preferences was just posted on FastTutors!

Tuition Details:
- Class: ${studentClass} (${board})
- Subject(s): ${subjects}
- Location: ${locationSummary}
- Teaching Mode: ${teachingMode}
- Schedule: ${classesPerWeek}
- Estimated Fee: ${feeText}
- FastCoins required to unlock parent contacts: ${fastCoins} Coins

View Full Tuition & Unlock Details:
${tuitionViewUrl}

*Note: For parent privacy, parent contact details are protected. Log in to your FastTutors account and use FastCoins to unlock verified contact details.

To manage your email preferences or unsubscribe from tuition alerts, visit:
${unsubscribeUrl}

Best regards,
The FastTutors Team
© 2026 FastTutors. All rights reserved.
`.trim();

  // Responsive HTML template
  const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>New Tuition Opportunity</title>
  <style>
    body {
      margin: 0;
      padding: 30px 15px;
      background-color: #f8fafc;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
      color: #1e293b;
      -webkit-font-smoothing: antialiased;
    }
    .container {
      max-width: 620px;
      margin: 0 auto;
      background-color: #ffffff;
      border-radius: 20px;
      overflow: hidden;
      box-shadow: 0 10px 30px rgba(15, 23, 42, 0.06);
      border: 1px solid #e2e8f0;
    }
    .header {
      background: linear-gradient(135deg, #1e3a8a 0%, #2563eb 50%, #4f46e5 100%);
      padding: 36px 32px;
      text-align: center;
      color: #ffffff;
    }
    .badge-icon {
      display: inline-block;
      width: 54px;
      height: 54px;
      line-height: 54px;
      background: rgba(255, 255, 255, 0.2);
      border-radius: 16px;
      font-size: 28px;
      margin-bottom: 12px;
    }
    .header h1 {
      margin: 0 0 6px 0;
      font-size: 26px;
      font-weight: 800;
      letter-spacing: -0.5px;
    }
    .header p {
      margin: 0;
      font-size: 15px;
      color: rgba(255, 255, 255, 0.9);
    }
    .content {
      padding: 32px 30px;
    }
    .greeting {
      font-size: 17px;
      font-weight: 600;
      color: #0f172a;
      margin-bottom: 8px;
    }
    .intro {
      font-size: 15px;
      line-height: 1.6;
      color: #475569;
      margin-top: 0;
      margin-bottom: 24px;
    }
    .details-box {
      background-color: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 16px;
      padding: 20px;
      margin-bottom: 24px;
    }
    .row {
      display: flex;
      padding: 10px 0;
      border-bottom: 1px dashed #e2e8f0;
      font-size: 14px;
    }
    .row:last-child {
      border-bottom: none;
      padding-bottom: 4px;
    }
    .label {
      width: 40%;
      font-weight: 600;
      color: #64748b;
    }
    .value {
      width: 60%;
      font-weight: 700;
      color: #0f172a;
      text-align: right;
    }
    .coins-tag {
      display: inline-block;
      background: #fef3c7;
      color: #b45309;
      font-weight: 700;
      padding: 3px 10px;
      border-radius: 12px;
      font-size: 13px;
    }
    .cta-container {
      text-align: center;
      margin: 32px 0 24px 0;
    }
    .cta-button {
      display: inline-block;
      background: linear-gradient(135deg, #2563eb, #1d4ed8);
      color: #ffffff !important;
      text-decoration: none;
      font-size: 16px;
      font-weight: 700;
      padding: 16px 36px;
      border-radius: 14px;
      box-shadow: 0 8px 20px rgba(37, 99, 235, 0.3);
    }
    .privacy-notice {
      background: #eff6ff;
      border-left: 4px solid #3b82f6;
      border-radius: 8px;
      padding: 14px 16px;
      margin: 24px 0;
      font-size: 13px;
      line-height: 1.5;
      color: #1e40af;
    }
    .footer {
      background-color: #f8fafc;
      padding: 24px 30px;
      border-top: 1px solid #e2e8f0;
      text-align: center;
      font-size: 12px;
      color: #94a3b8;
      line-height: 1.6;
    }
    .footer a {
      color: #64748b;
      text-decoration: underline;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <div class="badge-icon">🎯</div>
      <h1>New Tuition In Your Area</h1>
      <p>A parent posted a tuition requirement matching your location</p>
    </div>

    <div class="content">
      <div class="greeting">Hello ${recipientName},</div>
      <p class="intro">
        Good news! A new student tuition matching your preferred tutoring location was just published on FastTutors. Check out the requirement details below:
      </p>

      <div class="details-box">
        <table width="100%" cellpadding="8" cellspacing="0" style="font-size: 14px;">
          <tr style="border-bottom: 1px solid #f1f5f9;">
            <td style="color: #64748b; font-weight: 600;">Subject(s):</td>
            <td style="color: #0f172a; font-weight: 700; text-align: right;">${subjects}</td>
          </tr>
          <tr style="border-bottom: 1px solid #f1f5f9;">
            <td style="color: #64748b; font-weight: 600;">Class & Board:</td>
            <td style="color: #0f172a; font-weight: 700; text-align: right;">Class ${studentClass} (${board})</td>
          </tr>
          <tr style="border-bottom: 1px solid #f1f5f9;">
            <td style="color: #64748b; font-weight: 600;">Location:</td>
            <td style="color: #0f172a; font-weight: 700; text-align: right;">${locationSummary}</td>
          </tr>
          <tr style="border-bottom: 1px solid #f1f5f9;">
            <td style="color: #64748b; font-weight: 600;">Teaching Mode:</td>
            <td style="color: #0f172a; font-weight: 700; text-align: right;">${teachingMode}</td>
          </tr>
          <tr style="border-bottom: 1px solid #f1f5f9;">
            <td style="color: #64748b; font-weight: 600;">Schedule:</td>
            <td style="color: #0f172a; font-weight: 700; text-align: right;">${classesPerWeek}</td>
          </tr>
          <tr style="border-bottom: 1px solid #f1f5f9;">
            <td style="color: #64748b; font-weight: 600;">Estimated Fee:</td>
            <td style="color: #059669; font-weight: 800; text-align: right;">${feeText}</td>
          </tr>
          <tr>
            <td style="color: #64748b; font-weight: 600;">Unlock Cost:</td>
            <td style="text-align: right;"><span class="coins-tag">🪙 ${fastCoins} FastCoins</span></td>
          </tr>
        </table>
      </div>

      <div class="privacy-notice">
        🔒 <strong>Parent Privacy Protected:</strong> Direct parent phone numbers and contact details are protected behind FastCoins unlock. Sign in to your tutor account to unlock verified student details.
      </div>

      <div class="cta-container">
        <a href="${tuitionViewUrl}" class="cta-button" target="_blank">
          View Tuition & Apply Now →
        </a>
      </div>
    </div>

    <div class="footer">
      <p style="margin: 0 0 8px 0;">
        You received this email because you are a registered tutor on <strong>FastTutors</strong> with alerts enabled for this area.
      </p>
      <p style="margin: 0;">
        <a href="${unsubscribeUrl}" target="_blank">Unsubscribe from tuition alerts</a> • <a href="${frontendUrl}">FastTutors Portal</a>
      </p>
      <p style="margin: 8px 0 0 0; color: #cbd5e1;">
        © 2026 FastTutors Platform. All rights reserved.
      </p>
    </div>
  </div>
</body>
</html>
`.trim();

  const sendSmtpEmail = new SibApiV3Sdk.SendSmtpEmail();
  sendSmtpEmail.sender = {
    name: env.BREVO_SENDER_NAME || "FastTutors",
    email: env.BREVO_SENDER_EMAIL || "notifications@fasttutors.in",
  };
  sendSmtpEmail.to = [{ email: recipientEmail, name: recipientName }];
  sendSmtpEmail.subject = emailSubject;
  sendSmtpEmail.htmlContent = htmlContent;
  sendSmtpEmail.textContent = textContent;

  try {
    const response = await apiInstance.sendTransacEmail(sendSmtpEmail);
    return response;
  } catch (error) {
    // Check if Brevo returned a 400 or invalid email status (permanent failure)
    const status = error?.status || error?.response?.status;
    const errorMsg = error?.response?.body?.message || error?.message || "Brevo email send failed";

    const emailErr = new Error(errorMsg);
    if (status === 400 || (status >= 400 && status < 500 && status !== 429)) {
      emailErr.isPermanent = true;
    } else {
      emailErr.isPermanent = false;
    }
    throw emailErr;
  }
};

export default sendTuitionAlertMail;
