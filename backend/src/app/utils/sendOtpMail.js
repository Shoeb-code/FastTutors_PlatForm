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

    sendSmtpEmail.to = [
      {
        email,
      },
    ];

    sendSmtpEmail.subject = "FastTutors Email Verification OTP";

    sendSmtpEmail.htmlContent = `
      <div style="
        font-family: Arial, sans-serif;
        max-width: 600px;
        margin: auto;
        padding: 30px;
        background: #ffffff;
        border-radius: 16px;
        border: 1px solid #e5e7eb;
      ">
      
        <h1 style="
          color: #4f46e5;
          margin-bottom: 10px;
        ">
          FastTutors
        </h1>

        <p style="
          color: #475569;
          font-size: 16px;
        ">
          Verify your email address using the OTP below:
        </p>

        <div style="
          margin: 30px 0;
          text-align: center;
        ">
          <span style="
            display: inline-block;
            padding: 16px 32px;
            font-size: 32px;
            font-weight: bold;
            letter-spacing: 8px;
            background: #eef2ff;
            color: #4338ca;
            border-radius: 12px;
          ">
            ${otp}
          </span>
        </div>

        <p style="
          color: #64748b;
          font-size: 14px;
        ">
          This OTP will expire in 5 minutes.
        </p>

        <p style="
          color: #64748b;
          font-size: 14px;
          margin-top: 20px;
        ">
          If you did not request this email, you can safely ignore it.
        </p>

      </div>
    `;

    await apiInstance.sendTransacEmail(sendSmtpEmail);

  } catch (error) {
    console.log("❌ Brevo Email Error");

    console.log(error.message);

    throw new Error("Failed to send OTP email");
  }
};

export default sendOtpMail;