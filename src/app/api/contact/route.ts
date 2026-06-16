import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { name, email, company, type, message } = body;

  if (!name || !email || !message) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  // TODO: connect to email service (e.g. Resend, Nodemailer, SendGrid)
  // Example with Resend:
  // await resend.emails.send({
  //   from: "no-reply@asehpanel.com",
  //   to: "projects@asehpanel.com",
  //   subject: `New inquiry from ${name} — ${company || "N/A"}`,
  //   text: `Name: ${name}\nEmail: ${email}\nCompany: ${company}\nType: ${type}\n\n${message}`,
  // });

  console.log("[contact form]", { name, email, company, type, message });

  return NextResponse.json({ ok: true });
}
