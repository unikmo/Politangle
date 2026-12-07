import { NextResponse } from 'next/server';
import { allowAuth, authMailConfigured, consumeToken, emailAddress, requestReset, sameOrigin, sendAccountEmail, validPassword, validToken } from '../../../../lib/host-auth';

const headers={'Cache-Control':'no-store'};
const reply=(body:object,status=200)=>NextResponse.json(body,{status,headers});
export async function POST(request:Request) {
  if(!sameOrigin(request))return reply({error:'CROSS_SITE_REQUEST'},403);
  if(!authMailConfigured())return reply({error:'AUTH_NOT_CONFIGURED'},503);
  const input=await request.json().catch(()=>({})) as {email?:unknown;token?:unknown;password?:unknown}|null;
  if(input?.token!==undefined){
    if(!validToken(input.token)||!validPassword(input.password))return reply({error:'INVALID_PASSWORD_OR_LINK'},400);
    return await consumeToken(input.token,'reset',input.password)?reply({reset:true}):reply({error:'LINK_EXPIRED_OR_INVALID'},400);
  }
  const email=emailAddress(input?.email);
  if(email&&allowAuth('reset',email,3)){
    const user=requestReset(email);
    if(user)try{await sendAccountEmail(user,'reset');}catch{console.error('Politangle password reset delivery failed');}
  }
  return reply({sent:true});
}
