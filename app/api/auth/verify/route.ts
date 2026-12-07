import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { AUTH_SESSION_COOKIE } from '../../../../lib/auth-session';
import { allowAuth, authMailConfigured, consumeToken, sameOrigin, sendAccountEmail, sessionUser, validToken } from '../../../../lib/host-auth';

const headers={'Cache-Control':'no-store'};
const reply=(body:object,status=200)=>NextResponse.json(body,{status,headers});
export async function POST(request:Request) {
  if(!sameOrigin(request))return reply({error:'CROSS_SITE_REQUEST'},403);
  const input=await request.json().catch(()=>({})) as {token?:unknown}|null;
  if(validToken(input?.token))return await consumeToken(input.token,'verify')?reply({verified:true}):reply({error:'LINK_EXPIRED_OR_INVALID'},400);
  const user=sessionUser((await cookies()).get(AUTH_SESSION_COOKIE)?.value);
  if(!user)return reply({error:'SIGN_IN_REQUIRED'},401);
  if(user.verified===1)return reply({verified:true});
  if(!authMailConfigured())return reply({error:'AUTH_NOT_CONFIGURED'},503);
  if(!allowAuth('verify',user.email,3))return reply({error:'TOO_MANY_REQUESTS'},429);
  try{await sendAccountEmail(user,'verify');return reply({sent:true});}
  catch{return reply({error:'DELIVERY_FAILED'},503);}
}
