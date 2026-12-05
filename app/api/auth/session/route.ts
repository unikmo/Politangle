import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { AUTH_SESSION_COOKIE, AUTH_SESSION_MAX_AGE_SECONDS, authenticatedCertificationUser } from '../../../../lib/auth-session';
import { getAdminDb } from '../../../../lib/db';
import { checkPassword, createSession, createUser, destroySession, findUserByEmail, issueToken, normalizeEmail, validEmail } from '../../../../lib/local-auth';
import { mailConfigured, sendMail, siteUrl } from '../../../../lib/mail';

const noStore = { 'Cache-Control': 'no-store' };

export async function GET() {
  const user = await authenticatedCertificationUser();
  return NextResponse.json({ authenticated: Boolean(user), user: user ? { emailVerified: user.emailVerified, certificationAgeConfirmed: user.certificationAgeConfirmed, isAdmin: user.isAdmin } : null }, { headers: noStore });
}

export async function POST(request: Request) {
  const origin = request.headers.get('origin');
  if (origin && origin !== new URL(request.url).origin) {
    return NextResponse.json({ error: 'Cross-site session creation is not allowed.' }, { status: 403, headers: noStore });
  }
  const input = await request.json().catch(() => ({})) as { mode?: unknown; email?: unknown; password?: unknown; certificationAgeConfirmed?: unknown };
  const email = typeof input.email === 'string' ? normalizeEmail(input.email) : '';
  const password = typeof input.password === 'string' ? input.password : '';
  if (!validEmail(email) || password.length < 8 || password.length > 200) {
    return NextResponse.json({ error: 'Enter a valid email and a password of at least 8 characters.' }, { status: 400, headers: noStore });
  }
  try {
    let uid: string;
    if (input.mode === 'create') {
      try { uid = await createUser(email, password); }
      catch (error) {
        if (error instanceof Error && error.message === 'EMAIL_IN_USE') return NextResponse.json({ error: 'An account with this email already exists.' }, { status: 409, headers: noStore });
        throw error;
      }
      if (mailConfigured()) {
        const token = await issueToken(uid, 'verify');
        await sendMail(email, 'Verify your Politangle email', `Open this link to verify your email:\n${siteUrl()}/api/auth/verify?token=${token}\n\nIf you did not create an account, ignore this message.`).catch(() => undefined);
      }
    } else {
      const user = await findUserByEmail(email);
      if (!user || !(await checkPassword(password, user.passwordHash))) {
        return NextResponse.json({ error: 'Email or password is incorrect.' }, { status: 401, headers: noStore });
      }
      uid = user.uid;
    }
    const now = new Date().toISOString();
    const update: Record<string, unknown> = { updatedAt: now };
    if (input.certificationAgeConfirmed === true) update.certificationAgeConfirmedAt = now;
    await getAdminDb().collection('certificationUsers').doc(uid).set(update, { merge: true });
    const store = await cookies();
    store.set(AUTH_SESSION_COOKIE, await createSession(uid), {
      httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/', maxAge: AUTH_SESSION_MAX_AGE_SECONDS,
    });
    const user = await authenticatedCertificationUser();
    return NextResponse.json({
      authenticated: true,
      emailVerified: user?.emailVerified === true,
      certificationAgeConfirmed: user?.certificationAgeConfirmed === true,
      isAdmin: user?.isAdmin === true,
    }, { headers: noStore });
  } catch {
    return NextResponse.json({ error: 'Could not start a secure session.' }, { status: 500, headers: noStore });
  }
}

export async function DELETE() {
  const store = await cookies();
  const token = store.get(AUTH_SESSION_COOKIE)?.value;
  if (token) await destroySession(token).catch(() => undefined);
  store.set(AUTH_SESSION_COOKIE, '', { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/', maxAge: 0 });
  return NextResponse.json({ authenticated: false }, { headers: noStore });
}
