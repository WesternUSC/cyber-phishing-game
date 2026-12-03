
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
  try {
    const { policyTitle, userName } = await request.json();

    if (
      typeof policyTitle !== "string" ||
      !policyTitle.trim() ||
      policyTitle.length > 200
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid policy title." },
        { status: 400 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 465),
      secure: process.env.SMTP_SECURE === "true",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: `"USC Training Portal" <${process.env.SMTP_USER}>`,
      to: process.env.NOTIFICATION_EMAIL,
      subject: `USC Training: Policy Completed: ${policyTitle}`,
      text: `
        A user has successfully completed a policy knowledge check.

        Employee: ${userName}
        Policy: ${policyTitle}
        Result: 100% - Passed

        This is an automated notification from the USC Training Portal.
    `,
      html: `
        <div style="font-family: Arial, sans-serif; padding: 20px;">
            <h2 style="color: #4F2683;">
            Policy Knowledge Check Completed
            </h2>

            <p>A user has successfully completed a policy knowledge check.</p>

            <p><strong>Employee:</strong> ${userName}</p>

            <p><strong>Policy:</strong> ${policyTitle}</p>

            <p>
            <strong>Result:</strong>
            <span style="color: green;">100% - Passed</span>
            </p>

            <hr />

            <p style="color: #777;">
            Automated notification from the USC Training Portal.
            </p>
        </div>
    `,
    });

    return NextResponse.json({
      success: true,
      message: "Completion email sent successfully.",
    });

  } catch (error) {
    console.error("Policy completion email error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Unable to send completion email.",
      },
      { status: 500 }
    );
  }
}
