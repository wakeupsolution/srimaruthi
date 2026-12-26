
import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const {
      name,
      company,
      phone,
      moving_from,
      moving_to,
      moving_type,
      source,
      bhk,
      date,
      email,
      message,
      movingFrom,
      movingTo,
      service,
      from,
      to
    } = await req.json();

    // Validate required fields
    if (!name || !phone) {
      return NextResponse.json(
        { success: false, message: "Name and phone are required" },
        { status: 400 }
      );
    }

    if (!/^[0-9]{10}$/.test(String(phone))) {
      return NextResponse.json(
        { success: false, message: "Invalid mobile number" },
        { status: 400 }
      );
    }

    // All possible email fields
    const fields = {
      Name: name,
      Company: company,
      Mobile: phone,
      Email: email,
      Service: service  ,
      "Moving From": moving_from || movingFrom || from ,
      "Moving To": moving_to || movingTo || to,
      "Moving Type": moving_type,
      "Property Type": bhk,
      "Moving Date": date,
      Source: source,
      Message: message,
    };

    // Generate table rows only for fields with values
    const tableRows = Object.entries(fields)
      .filter(([key, value]) => {
        return (
          value !== null &&
          value !== undefined &&
          String(value).trim() !== ""
        );
      })
      .map(
        ([key, value]) => `
          <tr>
            <td style="padding:10px;border:1px solid #ddd;">
              <b>${escapeHtml(key)}</b>
            </td>
            <td style="padding:10px;border:1px solid #ddd;">
              ${escapeHtml(value)}
            </td>
          </tr>
        `
      )
      .join("");

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: `"Sri maruthi gloves house" <${process.env.SMTP_USER}>`,
      to: process.env.REGISTRATION_EMAIL,
      replyTo: email || process.env.SMTP_USER,
      subject: "New Moving Enquiry - Sri maruthi gloves house",
    
html: `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>

<body style="
  margin:0;
  padding:0;
  background-color:#f1f5f9;
  font-family:Arial,Helvetica,sans-serif;
">

  <div style="
    max-width:650px;
    margin:30px auto;
    background:#ffffff;
    border-radius:12px;
    overflow:hidden;
    border:1px solid #e2e8f0;
  ">

    <!-- Header -->
    <div style="
      background:#082D52;
      padding:30px 25px;
      text-align:center;
    ">
      <h1 style="
        margin:0;
        color:#ffffff;
        font-size:25px;
        font-weight:700;
      ">
        Sri maruthi gloves house
      </h1>

      <p style="
        margin:10px 0 0;
        color:#cbd5e1;
        font-size:14px;
      ">
        New Website Enquiry Received
      </p>
    </div>

    <!-- Content -->
    <div style="padding:30px 25px;">

      <h2 style="
        color:#082D52;
        font-size:20px;
        margin:0 0 10px;
      ">
        Enquiry Details
      </h2>

      <p style="
        color:#64748b;
        font-size:14px;
        margin:0 0 22px;
        line-height:1.6;
      ">
        A new customer has submitted an enquiry through your website.
        Here are the details:
      </p>

      <!-- Details Table -->
      <table width="100%" cellpadding="0" cellspacing="0"
        style="
          border-collapse:collapse;
          font-size:14px;
        ">

        ${tableRows}

      </table>

      <!-- Footer Message -->
      <div style="
        margin-top:25px;
        padding:16px;
        background:#eff6ff;
        border-left:4px solid #2563eb;
        border-radius:5px;
      ">
        <p style="
          margin:0;
          color:#1e40af;
          font-size:13px;
          line-height:1.6;
        ">
          Please contact the customer as soon as possible
          to follow up on this enquiry.
        </p>
      </div>

    </div>

    <!-- Footer -->
    <div style="
      background:#f8fafc;
      padding:20px;
      text-align:center;
      border-top:1px solid #e2e8f0;
    ">
      <p style="
        margin:0;
        color:#64748b;
        font-size:12px;
      ">
        © ${new Date().getFullYear()} Sri maruthi gloves house.
        All rights reserved.
      </p>

      <p style="
        margin:8px 0 0;
        color:#94a3b8;
        font-size:11px;
      ">
        This is an automated website enquiry notification.
      </p>
    </div>

  </div>

</body>
</html>
`,
 
    });

    return NextResponse.json({
      success: true,
      message: "Enquiry sent successfully",
    });

  } catch (error) {
    console.error("SMTP Error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to send enquiry" },
      { status: 500 }
    );
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[char]);
}
