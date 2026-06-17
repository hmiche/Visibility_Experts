import { Resend } from 'resend';
const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;
const FROM = process.env.EMAIL_FROM || 'Visibility Experts <hello@example.com>';

export async function sendClientConfirmation(opts: {
  to: string; name: string; packageName: string; duration: string; date: string; time: string; meetingLink?: string;
}) {
  if (!resend) { console.warn('Resend not configured'); return; }
  const html = `
    <h2>Thanks, ${opts.name}!</h2>
    <p>Your <strong>${opts.packageName}</strong> (${opts.duration}) is confirmed for ${opts.date} at ${opts.time}.</p>
    ${opts.meetingLink ? `<p>Join: <a href="${opts.meetingLink}">${opts.meetingLink}</a></p>` : `<p>We'll email your video meeting link shortly.</p>`}
    <p>Questions? Reply to this email.</p>
    <p>— WebsiteSEOPro</p>`;
  await resend.emails.send({ from: FROM, to: opts.to, subject: 'Your SEO consultation is confirmed', html });
}

export async function sendAdminNotification(opts: {
  name: string; email: string; websiteUrl: string; mainProblem: string; packageName: string; preferredDate: string; preferredTime: string; sessionId: string;
}) {
  if (!resend) return;
  const to = process.env.ADMIN_NOTIFY_EMAIL || process.env.ADMIN_EMAIL!;
  const html = `
    <h2>New paid booking</h2>
    <ul>
      <li><b>Client:</b> ${opts.name} (${opts.email})</li>
      <li><b>Website:</b> ${opts.websiteUrl}</li>
      <li><b>Problem:</b> ${opts.mainProblem}</li>
      <li><b>Package:</b> ${opts.packageName}</li>
      <li><b>When:</b> ${opts.preferredDate} ${opts.preferredTime}</li>
      <li><b>Stripe session:</b> ${opts.sessionId}</li>
    </ul>`;
  await resend.emails.send({ from: FROM, to, subject: `New booking: ${opts.name}`, html });
}
