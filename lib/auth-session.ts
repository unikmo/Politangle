import { cookies } from 'next/headers';
import { getAdminDb } from './db';
import { isConfiguredAdmin } from './admin-access';
import { userForSession } from './local-auth';

export const AUTH_SESSION_COOKIE = 'politangle_session';
export { SESSION_SECONDS as AUTH_SESSION_MAX_AGE_SECONDS } from './local-auth';

export type CertificationUser = {
  uid: string;
  emailVerified: boolean;
  certificationAgeConfirmed: boolean;
  isAdmin: boolean;
};

export async function authenticatedCertificationUser(): Promise<CertificationUser | null> {
  const store = await cookies();
  const session = store.get(AUTH_SESSION_COOKIE)?.value;
  if (!session) return null;
  try {
    const user = await userForSession(session);
    if (!user) return null;
    const profile = await getAdminDb().collection('certificationUsers').doc(user.uid).get();
    return {
      uid: user.uid,
      emailVerified: user.emailVerified,
      certificationAgeConfirmed: profile.data()?.certificationAgeConfirmedAt != null || profile.data()?.adultConfirmedAt != null,
      isAdmin: isConfiguredAdmin({ uid: user.uid, email: user.email, email_verified: user.emailVerified }),
    };
  } catch {
    return null;
  }
}

export async function authenticatedAdmin() {
  const user = await authenticatedCertificationUser();
  return user?.isAdmin ? user : null;
}
