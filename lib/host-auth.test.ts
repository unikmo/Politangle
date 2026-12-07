import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync,rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { allowAuth, authDb, authenticate, consumeToken, createSession, issueToken, register, revokeSession, sameOrigin, sessionUser } from './host-auth';

test('self-hosted accounts verify mail tokens, preserve the original UID, and revoke sessions on reset',async()=>{
  const dir=mkdtempSync(join(tmpdir(),'pa-auth-'));
  process.env.POLITANGLE_DATA_DIR=dir;
  process.env.POLITANGLE_ORIGIN='https://qa.example.test';
  try{
    const account=await register('qa@example.test','Old synthetic password 123');
    assert.ok(account);
    assert.equal(await register(account.email,'Other synthetic pass'),null);
    assert.equal(await authenticate(account.email,'Wrong synthetic pass'),null);
    assert.equal((await authenticate(account.email,'Old synthetic password 123'))?.uid,account.uid);
    const session=createSession(account.uid,account.password);
    assert.equal(sessionUser(session)?.verified,0);
    const email=issueToken(account.uid,'verify');
    assert.equal(await consumeToken(email,'reset','Reset synthetic pass'),false);
    assert.equal(await consumeToken(email,'verify'),true);
    assert.equal(await consumeToken(email,'verify'),false);
    assert.equal(sessionUser(session)?.verified,1);
    const reset=issueToken(account.uid,'reset');
    assert.equal(await consumeToken(reset,'reset','New synthetic password 123'),true);
    assert.equal(sessionUser(session),undefined);
    assert.throws(()=>createSession(account.uid,account.password));
    const updated=await authenticate(account.email,'New synthetic password 123');
    assert.equal(updated?.uid,account.uid);
    const newSession=createSession(updated!.uid,updated!.password);
    revokeSession(newSession);
    assert.equal(sessionUser(newSession),undefined);
    assert.ok(allowAuth('test',account.email,1));
    assert.equal(allowAuth('test',account.email,1),false);
    const req=(origin:string)=>new Request('http://127.0.0.1/api/auth/session',{headers:{origin,'content-type':'application/json'}});
    assert.equal(sameOrigin(req('https://qa.example.test')),true);
    assert.equal(sameOrigin(req('https://other.example.test')),false);
  }finally{authDb().close();rmSync(dir,{recursive:true,force:true});}
});
