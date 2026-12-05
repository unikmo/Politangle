import nodemailer from 'nodemailer';

// HostEurope cPanel mailbox, e.g. noreply@politangle.org. Server-only settings.
function config() {
  return {
    host: process.env.SMTP_HOST?.trim() || '',
    port: Number(process.env.SMTP_PORT || 465),
    user: process.env.SMTP_USER?.trim() || '',
    pass: process.env.SMTP_PASSWORD || '',
    from: process.env.SMTP_FROM?.trim() || process.env.SMTP_USER?.trim() || '',
  };
}
export function mailConfigured() {
  const c = config();
  return Boolean(c.host && c.user && c.pass && c.from);
}

export async function sendMail(to: string, subject: string, text: string) {
  const c = config();
  if (!mailConfigured()) throw new Error('MAIL_NOT_CONFIGURED');
  const transport = nodemailer.createTransport({
    host: c.host, port: c.port, secure: c.port === 465, auth: { user: c.user, pass: c.pass },
    connectionTimeout: 10000, greetingTimeout: 10000, socketTimeout: 15000,
    disableFileAccess: true, disableUrlAccess: true,
  });
  const result = await transport.sendMail({ from: { name: 'Politangle', address: c.from }, to, subject, text });
  if (!result.accepted?.length) throw new Error('MAIL_NOT_ACCEPTED');
}

export const siteUrl = () => (process.env.NEXT_PUBLIC_SITE_URL || 'https://politangle.org').replace(/\/$/, '');
