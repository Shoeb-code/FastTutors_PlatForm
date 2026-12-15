import SibApiV3Sdk from "sib-api-v3-sdk";
import { env } from "../config/env.js";
import apiInstance from "../config/brevo.js";

const sendOtpMail = async (email, otp) => {
  try {
    const sendSmtpEmail = new SibApiV3Sdk.SendSmtpEmail();
    sendSmtpEmail.sender = {
      name:env.BREVO_SENDER_NAME,
      email:env.BREVO_SENDER_EMAIL,
    };
    
    sendSmtpEmail.to = [{email,},];
    sendSmtpEmail.subject = "FastTutors Email Verification OTP";
    sendSmtpEmail.htmlContent = `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
</head>

<body style="
margin:0;
padding:40px 20px;
background:#f8fafc;
font-family:Arial,Helvetica,sans-serif;
">

<table
width="100%"
cellpadding="0"
cellspacing="0"
style="max-width:620px;margin:auto;"
>

<tr>
<td>

<!-- Card -->

<div style="
background:#ffffff;
border-radius:24px;
overflow:hidden;
box-shadow:0 15px 50px rgba(15,23,42,.08);
border:1px solid #e2e8f0;
">

<!-- Header -->

<div style="
padding:50px 40px;
background:linear-gradient(135deg,#2563eb,#4f46e5,#7c3aed);
text-align:center;
">

<div style="
display:inline-block;
padding:14px 18px;
background:rgba(255,255,255,.15);
border-radius:18px;
font-size:34px;
">
🎓
</div>

<h1 style="
margin:18px 0 8px;
color:white;
font-size:34px;
font-weight:700;
">
FastTutors
</h1>

<p style="
margin:0;
color:rgba(255,255,255,.9);
font-size:16px;
">
Secure Email Verification
</p>

</div>

<!-- Body -->

<div style="padding:45px;">

<h2 style="
margin:0;
color:#0f172a;
font-size:28px;
font-weight:700;
">
Verify your email
</h2>

<p style="
margin-top:18px;
font-size:16px;
line-height:28px;
color:#475569;
">
Welcome to <strong>FastTutors</strong> 👋

Use the verification code below to continue creating your account.
</p>

<!-- OTP -->

<div style="
margin:40px 0;
text-align:center;
">

<div style="
display:inline-block;
padding:20px 38px;
border-radius:18px;
background:#eff6ff;
border:2px dashed #3b82f6;
">

<div style="
font-size:42px;
font-weight:700;
letter-spacing:12px;
color:#1d4ed8;
">
${otp}
</div>

</div>

</div>

<!-- Expiry -->

<div style="
background:#f8fafc;
border:1px solid #e2e8f0;
border-radius:16px;
padding:18px;
">

<p style="
margin:0;
font-size:15px;
color:#334155;
">

⏳ <strong>This OTP expires in 5 minutes.</strong>

</p>

<p style="
margin-top:8px;
font-size:14px;
color:#64748b;
">
Never share this code with anyone.
FastTutors will never ask you for your OTP.
</p>

</div>

<!-- Divider -->

<div style="
margin:40px 0;
height:1px;
background:#e2e8f0;
"></div>

<!-- Security -->

<h3 style="
margin:0;
color:#0f172a;
font-size:20px;
">
Security Tips
</h3>

<ul style="
padding-left:20px;
margin-top:16px;
color:#475569;
line-height:28px;
font-size:15px;
">

<li>Use this code only on FastTutors.</li>

<li>Never forward this email.</li>

<li>Ignore this email if you didn't request it.</li>

</ul>

<!-- Footer -->

<div style="
margin-top:45px;
padding:25px;
background:#f8fafc;
border-radius:16px;
text-align:center;
">

<p style="
margin:0;
font-size:14px;
color:#64748b;
">
Need help?

Contact us anytime at

</p>

<p style="
margin-top:8px;
">

<a
href="mailto:support@fasttutors.in"
style="
color:#2563eb;
font-size:15px;
font-weight:600;
text-decoration:none;
"
>

support@fasttutors.in

</a>

</p>

</div>

</div>

<!-- Bottom -->

<div style="
padding:22px;
text-align:center;
background:#ffffff;
border-top:1px solid #e2e8f0;
">

<p style="
margin:0;
font-size:13px;
color:#94a3b8;
">
© 2026 FastTutors. All rights reserved.
</p>

</div>

</div>

</td>
</tr>

</table>

</body>
</html>
`;

    await apiInstance.sendTransacEmail(sendSmtpEmail);

  } catch (error) {
    const status = error?.status || error?.response?.statusCode;
    const detail =
      error?.response?.body?.message ||
      error?.response?.text ||
      error.message ||
      status ||
      "Unknown error";
    console.log("❌ Brevo Email Error:", detail);

    if (env.NODE_ENV !== "production") {
      console.warn(
        `[DEV OTP FALLBACK] Brevo delivery skipped in non-production (${status || error.message}). Verification OTP for ${email}: ${otp}`
      );
      return;
    }

    throw new Error("Failed to send OTP email");
  }
};

export default sendOtpMail;