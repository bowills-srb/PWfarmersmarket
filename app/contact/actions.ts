"use server";

import { Resend } from "resend";

interface ContactState {
  success: boolean;
  error: string;
}

export async function sendContactEmail(
  _prevState: ContactState,
  formData: FormData
): Promise<ContactState> {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const subject = formData.get("subject") as string;
  const message = formData.get("message") as string;

  if (!name || !email || !subject || !message) {
    return { success: false, error: "All fields are required." };
  }

  if (!process.env.RESEND_API_KEY) {
    return { success: false, error: "Email service is not configured. Please try again later." };
  }

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    await resend.emails.send({
      from: "Point Washington Farmers Market <noreply@pwfarmersmarket.com>",
      to: "hello@pwfarmersmarket.com",
      replyTo: email,
      subject: `[Contact Form] ${subject}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      html: `
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <hr />
        <p>${message.replace(/\n/g, "<br/>")}</p>
      `,
    });

    return { success: true, error: "" };
  } catch {
    return { success: false, error: "Failed to send your message. Please try again." };
  }
}
