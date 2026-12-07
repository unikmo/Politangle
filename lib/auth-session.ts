import { cookies } from 'next/headers';
import { getAdminDb } from './host-storage';
import { MAX_AGE, sessionUser } from './host-auth';
import { isConfiguredAdmin } from './admin-access';

export const AUTH_SESSION_COOKIE = 'politangle_session';
export const AUTH_SESSION_MAX_AGE_SECONDS = MAX_AGE;
export type CertificationUser = { uid:string; emailVerified:boolean; certificationAgeConfirmed:boolean; isAdmin:boolean; };

export async function certificationUser(identity:{uid:string;email:string;verified:number}):Promise<CertificationUser> {
  const profile=(await getAdminDb().collection('certificationUsers').doc(identity.uid).get()).data();
  return {uid:identity.uid,emailVerified:identity.verified===1,
    certificationAgeConfirmed:profile?.certificationAgeConfirmedAt!=null||profile?.adultConfirmedAt!=null,
    isAdmin:isConfiguredAdmin({uid:identity.uid,email:identity.email,email_verified:identity.verified===1})};
}
export async function authenticatedCertificationUser():Promise<CertificationUser|null> {
  const value=(await cookies()).get(AUTH_SESSION_COOKIE)?.value;
  try { const user=sessionUser(value);return user?await certificationUser(user):null; } catch {return null;}
}
export async function authenticatedAdmin() {
  const user=await authenticatedCertificationUser();
  return user?.isAdmin?user:null;
}
