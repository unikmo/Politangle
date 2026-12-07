import assert from 'node:assert/strict';
import { createServer } from 'node:net';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawn } from 'node:child_process';
import { setTimeout as sleep } from 'node:timers/promises';

const captured=[];
const smtp=createServer(client=>{
  let pending='', data=null;
  client.write('220 private-qa SMTP\r\n');
  client.on('data',chunk=>{
    pending+=chunk;
    for(let i;(i=pending.indexOf('\r\n'))>=0;){
      const line=pending.slice(0,i);pending=pending.slice(i+2);
      if(data!==null){
        if(line==='.') {captured.push(data.join('\n'));data=null;client.write('250 queued locally\r\n');}
        else data.push(line);
      }else if(line==='DATA'){data=[];client.write('354 End with dot\r\n');}
      else if(line==='QUIT'){client.end('221 closing\r\n');}
      else client.write('250 OK\r\n');
    }
  });
});
await new Promise((ok,fail)=>{smtp.on('error',fail);smtp.listen(0,'127.0.0.1',ok);});
const temp=mkdtempSync(join(tmpdir(),'pa-http-'));
const origin='https://qa.example.test';
const port=process.env.QA_PORT||'43879', base='http://127.0.0.1:'+port;
const env={PATH:process.env.PATH,HOME:process.env.HOME,HOSTNAME:'127.0.0.1',PORT:port,NODE_ENV:'production',COMMIT_REF:process.env.COMMIT_REF||'test',
  POLITANGLE_DATA_DIR:temp,POLITANGLE_ORIGIN:origin,CONTACT_SMTP_HOST:'127.0.0.1',CONTACT_SMTP_PORT:String(smtp.address().port),
  CONTACT_SMTP_USER:'team@example.test',CONTACT_TO_EMAIL:'inbox@example.test',NEXT_TELEMETRY_DISABLED:'1'};
let proc;
const launch=async()=>{
  proc=spawn(process.execPath,['server.js'],{env,stdio:['ignore','ignore','inherit']});
  for(let i=0;i<60;i++){
    try {if((await fetch(base+'/api/storage/health')).ok)return;}catch{}
    if(proc.exitCode!==null)break;
    await sleep(250);
  }
  throw Error('App or private database did not start');
};
const stop=async()=>{
  if(proc?.exitCode===null){proc.kill();await new Promise(ok=>proc.once('exit',ok));}
};
const req=async(path,{body,method,cookie,source=origin}={})=>{
  const r=await fetch(base+path,{method:method??(body?'POST':'GET'),headers:{origin:source,'content-type':'application/json',...(cookie?{cookie}:{})},body:body?JSON.stringify(body):undefined});
  return {status:r.status,body:await r.json(),cookie:r.headers.get('set-cookie')};
};
const link=(i,purpose)=>{
  const raw=captured[i]?.replaceAll('=\n','').replaceAll('=3D','=');
  const match=raw?.match(new RegExp(purpose+'=([a-zA-Z0-9_-]{43})'));
  assert.ok(match,'mail contains a one-time '+purpose+' URL');
  return match[1];
};
try{
  await launch();
  const account={email:'fixture@example.test',password:'Private QA temporary password XX',mode:'create',certificationAgeConfirmed:true};
  assert.equal((await req('/api/auth/session',{body:account,source:'https://unrelated.example.test'})).status,403);
  let result=await req('/api/auth/session',{body:account});
  assert.equal(result.status,200);assert.equal(result.body.verificationSent,true);
  assert.match(result.cookie,/HttpOnly/i);assert.match(result.cookie,/Secure/i);
  let cookie=result.cookie.split(';')[0];
  const token=link(0,'verify');
  assert.equal((await req('/api/auth/verify',{body:{token}})).status,200);
  assert.equal((await req('/api/auth/verify',{body:{token}})).status,400);
  assert.equal((await req('/api/auth/session',{cookie})).body.user.emailVerified,true);
  assert.equal((await req('/api/account/summary',{cookie})).status,200);
  assert.equal((await req('/api/admin/overview',{cookie})).status,403);
  assert.equal((await req('/api/auth/password-reset',{body:{email:account.email}})).status,200);
  const reset=link(1,'reset');
  const password='Changed private QA temporary password';
  assert.equal((await req('/api/auth/password-reset',{body:{token:reset,password}})).status,200);
  assert.equal((await req('/api/auth/session',{cookie})).body.authenticated,false);
  assert.equal((await req('/api/auth/session',{body:{...account,mode:'sign-in'}})).status,401);
  await stop();await launch();
  result=await req('/api/auth/session',{body:{...account,mode:'sign-in',password}});
  assert.equal(result.status,200);assert.equal(result.body.emailVerified,true);assert.equal(result.body.certificationAgeConfirmed,true);
  cookie=result.cookie.split(';')[0];
  assert.equal((await req('/api/auth/session',{method:'DELETE',cookie})).status,200);
  assert.equal((await req('/api/auth/session',{cookie})).body.authenticated,false);
  console.log('PASS private Host Europe stack: CSRF, account creation, verification mail and single-use link, password-reset mail, session revocation, restart, sign-in, and logout.');
}finally{await stop();smtp.close();rmSync(temp,{recursive:true,force:true});}
