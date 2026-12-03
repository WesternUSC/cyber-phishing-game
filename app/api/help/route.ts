
import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const {
      policyTitle,
      userName,
      recipientEmail,
    } = await request.json();

    if (!policyTitle?.trim()) {
      return NextResponse.json(
        { error: "Policy title is required." },
        { status: 400 }
      );
    }

    if (!userName?.trim()) {
      return NextResponse.json(
        { error: "User name is required." },
        { status: 400 }
      );
    }

    const { data, error } = await resend.emails.send({
      from: "onboarding@resend.dev",
      to: ["matthew.morelli@westernusc.ca"],
      replyTo: recipientEmail,
      subject: "Policy Completion Notification",
      html: `
        <h2>Policy Completed!</h2>

        <p>
          <strong>User:</strong> ${userName}
        </p>

        <p>
          <strong>Completed Policy:</strong> ${policyTitle}
        </p>

        <p>
          The user has successfully completed
          the knowledge check with a score of 100%.
        </p>
      `,
    });

    if (error) {
      console.error("Resend error:", error);

      return NextResponse.json(
        { error: error.message },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      id: data?.id,
    });

  } catch (error) {
    console.error("API error:", error);

    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Unexpected error occurred.",
      },
      { status: 500 }
    );
  }
}
