import { NextResponse } from 'next/server';
import { getAdminDb } from '../../../../lib/db';
import { consumeToken } from '../../../../lib/local-auth';
import { siteUrl } from '../../../../lib/mail';

export async function GET(request: Request) {
  const token = new URL(request.url).searchParams.get('token') ?? '';
  const uid = token.length >= 40 ? await consumeToken(token, 'verify') : null;
  if (uid) await getAdminDb().collection('authUsers').doc(uid).update({ emailVerified: true });
  return NextResponse.redirect(`${siteUrl()}/account?verified=${uid ? '1' : '0'}`, { headers: { 'Cache-Control': 'no-store' } });
}
