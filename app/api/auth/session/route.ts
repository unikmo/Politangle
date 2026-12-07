import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { AUTH_SESSION_COOKIE, AUTH_SESSION_MAX_AGE_SECONDS, authenticatedCertificationUser, certificationUser } from '../../../../lib/auth-session';
import { allowAuth, authenticate, authMailConfigured, createSession, emailAddress, register, revokeSession, sameOrigin, sendAccountEmail, validPassword } from '../../../../lib/host-auth';
import { getAdminDb } from '../../../../lib/host-storage';

const noStore = { 'Cache-Control': 'no-store' };
const cookie={httpOnly:true,secure:process.env.NODE_ENV==='production',sameSite:'lax' as const,path:'/'};
function error(message:string,status:number){return NextResponse.json({error:message},{status,headers:noStore});}
export async function GET() {
  const user=await authenticatedCertificationUser();
  return NextResponse.json({authenticated:Boolean(user),user:user?{emailVerified:user.emailVerified,certificationAgeConfirmed:user.certificationAgeConfirmed,isAdmin:user.isAdmin}:null},{headers:noStore});
}
export async function POST(request:Request) {
  if(!sameOrigin(request))return error('Cross-site sign-in is not allowed.',403);
  if(!authMailConfigured())return error('Account service is not configured.',503);
  const input=await request.json().catch(()=>({})) as {mode?:unknown;email?:unknown;password?:unknown;certificationAgeConfirmed?:unknown}|null;
  const email=emailAddress(input?.email), password=input?.password, mode=input?.mode;
  if(!email||!validPassword(password)||(mode!=='create'&&mode!=='sign-in')) return error('Enter a valid email address and password.',400);
  try{
    if(!allowAuth(mode,email,mode==='create'?3:8))return error('Too many requests. Try again in a few minutes.',429);
    const user=mode==='create'?await register(email,password):await authenticate(email,password);
    if(!user)return error('Could not sign in or create an account. If you already have an account, try password reset.',401);
    const profile=getAdminDb().collection('certificationUsers').doc(user.uid);
    const now=new Date().toISOString();
    await profile.set({updatedAt:now,...(input?.certificationAgeConfirmed===true?{certificationAgeConfirmedAt:now}:{})},{merge:true});
    const {emailVerified,certificationAgeConfirmed,isAdmin}=await certificationUser(user);
    const store=await cookies();
    revokeSession(store.get(AUTH_SESSION_COOKIE)?.value);
    store.set(AUTH_SESSION_COOKIE,createSession(user.uid,user.password),{...cookie,maxAge:AUTH_SESSION_MAX_AGE_SECONDS});
    let verificationSent=false;
    if(mode==='create') {
      try {await sendAccountEmail(user,'verify');verificationSent=true;} catch {console.error('Politangle verification email delivery failed');}
    }
    return NextResponse.json({authenticated:true,emailVerified,certificationAgeConfirmed,isAdmin,verificationSent},{headers:noStore});
  }catch{return error('Account service is temporarily unavailable.',503);}
}
export async function DELETE(request:Request) {
  if(!sameOrigin(request))return error('Cross-site sign-out is not allowed.',403);
  const store=await cookies();
  revokeSession(store.get(AUTH_SESSION_COOKIE)?.value);
  store.set(AUTH_SESSION_COOKIE,'',{...cookie,maxAge:0});
  return NextResponse.json({authenticated:false},{headers:noStore});
}
