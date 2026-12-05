import { NextResponse } from 'next/server';
import { getAdminDb } from '../../../../lib/db';
import { consumeToken, findUserByEmail, hashPassword, issueToken, normalizeEmail, validEmail } from '../../../../lib/local-auth';
import { mailConfigured, sendMail, siteUrl } from '../../../../lib/mail';

const noStore = { 'Cache-Control': 'no-store' };
const crossSite = (request: Request) => { const o = request.headers.get('origin'); return Boolean(o && o !== new URL(request.url).origin); };

// Step 1: always answers {sent:true} so the form cannot be used to discover accounts.
export async function POST(request: Request) {
  if (crossSite(request)) return NextResponse.json({ error: 'CROSS_SITE_REQUEST' }, { status: 403 });
  if (!mailConfigured()) return NextResponse.json({ error: 'AUTH_NOT_CONFIGURED' }, { status: 503 });
  const input = await request.json().catch(() => ({})) as { email?: unknown };
  const email = typeof input.email === 'string' ? normalizeEmail(input.email) : '';
  if (validEmail(email)) {
    const user = await findUserByEmail(email).catch(() => null);
    if (user) {
      const token = await issueToken(user.uid, 'reset');
      await sendMail(email, 'Reset your Politangle password', `Open this link within one hour to choose a new password:\n${siteUrl()}/account?reset=${token}\n\nIf you did not ask for this, ignore this message.`).catch(() => undefined);
    }
  }
  return NextResponse.json({ sent: true }, { headers: noStore });
}

// Step 2: set the new password with the emailed token.
export async function PUT(request: Request) {
  if (crossSite(request)) return NextResponse.json({ error: 'CROSS_SITE_REQUEST' }, { status: 403 });
  const input = await request.json().catch(() => ({})) as { token?: unknown; password?: unknown };
  const token = typeof input.token === 'string' ? input.token : '';
  const password = typeof input.password === 'string' ? input.password : '';
  if (token.length < 40 || password.length < 8 || password.length > 200) return NextResponse.json({ error: 'INVALID_REQUEST' }, { status: 400, headers: noStore });
  const uid = await consumeToken(token, 'reset');
  if (!uid) return NextResponse.json({ error: 'LINK_EXPIRED' }, { status: 400, headers: noStore });
  const db = getAdminDb();
  await db.collection('authUsers').doc(uid).set({ passwordHash: await hashPassword(password), emailVerified: true }, { merge: true });
  return NextResponse.json({ reset: true }, { headers: noStore });
}
