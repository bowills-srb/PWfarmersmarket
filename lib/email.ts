import { Resend } from "resend";

let _resend: Resend | null = null;

function getResend(): Resend | null {
  if (!process.env.RESEND_API_KEY) return null;
  if (!_resend) _resend = new Resend(process.env.RESEND_API_KEY);
  return _resend;
}

const FROM = "Point Washington Farmers Market <noreply@pwfarmersmarket.com>";

export async function sendWelcomeEmail(to: string, name: string) {
  const resend = getResend();
  if (!resend) return;
  await resend.emails.send({
    from: FROM,
    to,
    subject: "Welcome to Point Washington Farmers Market!",
    html: `
      <h2>Welcome${name ? `, ${name}` : ""}!</h2>
      <p>Thanks for creating your account at Point Washington Farmers Market.</p>
      <p>Visit us every <strong>Saturday 8am–12pm</strong> at 123 Cabbage Rose Ln, Santa Rosa Beach, FL.</p>
      <p>Ready to get fresh produce delivered weekly? <a href="${process.env.NEXT_PUBLIC_SITE_URL}/membership">Join our CSA</a>.</p>
    `,
  });
}

export async function sendSubscriptionConfirmationEmail(
  to: string,
  name: string,
  tierName: string
) {
  const resend = getResend();
  if (!resend) return;
  await resend.emails.send({
    from: FROM,
    to,
    subject: `Your ${tierName} CSA subscription is active!`,
    html: `
      <h2>You're in${name ? `, ${name}` : ""}!</h2>
      <p>Your <strong>${tierName}</strong> CSA subscription is now active.</p>
      <p>You'll receive your first box at the market this Saturday. Look for the CSA pickup table near the main entrance.</p>
      <p><a href="${process.env.NEXT_PUBLIC_SITE_URL}/account">View your account</a> to see upcoming box contents.</p>
      <p>See you Saturday!</p>
      <p>— The PWFM Team</p>
    `,
  });
}

export async function sendBoxReadyEmail(
  to: string,
  name: string,
  pickupDate: string,
  items: string[]
) {
  const resend = getResend();
  if (!resend) return;
  const itemList = items.map((i) => `<li>${i}</li>`).join("");
  await resend.emails.send({
    from: FROM,
    to,
    subject: `Your box is ready for pickup — ${pickupDate}`,
    html: `
      <h2>Your box is ready${name ? `, ${name}` : ""}!</h2>
      <p>Your CSA box is packed and ready for pickup on <strong>${pickupDate}</strong>.</p>
      ${items.length > 0 ? `<h3>This week's items:</h3><ul>${itemList}</ul>` : ""}
      <p>Pickup is Saturday 8am–12pm at the CSA table near the market entrance.</p>
      <p><a href="${process.env.NEXT_PUBLIC_SITE_URL}/account/box">View box details</a></p>
    `,
  });
}
