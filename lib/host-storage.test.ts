import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { FieldValue, Store } from './host-storage';

test('local school, feedback and certification data stay durable and transactions roll back', async ()=>{
  const dir=mkdtempSync(join(tmpdir(),'pa-sqlite-'));
  process.env.POLITANGLE_DATA_DIR=dir;
  const store=new Store();
  try{
    const docs=store.collection('certificates'), cert=docs.doc('original-cert');
    await cert.create({uid:'original-uid',issued:'2026-01-01',stats:{ok:1,other:2}});
    await cert.set({stats:{ok:2}},{merge:true});
    await docs.doc('foreign').create({uid:'different'});
    assert.deepEqual((await cert.get()).data()?.stats,{ok:2,other:2});
    assert.equal((await docs.where('uid','==','original-uid').limit(1).get()).docs[0].id,'original-cert');
    assert.equal((await docs.count().get()).data().count,2);
    const counter=store.collection('feedback').doc('rating');
    await Promise.all(Array.from({length:24},()=>store.runTransaction(tx=>tx.set(counter,{n:FieldValue.increment(1),taken:FieldValue.serverTimestamp()},{merge:true}))));
    await assert.rejects(store.runTransaction(tx=>{tx.update(counter,{n:0});tx.create(cert,{});}));
    assert.equal((await counter.get()).data()?.n,24);
    const assessment=store.collection('schoolAssessments').doc('paper');
    await assessment.create({expiresAt:'2026-01-01T00:00:00.000Z'});
    const answer=assessment.collection('answers').doc('private');
    await answer.create({response:'x'});
    await store.purgeExpired('2026-12-01T00:00:00.000Z');
    assert.equal((await assessment.get()).exists,false);
    assert.equal((await answer.get()).exists,false);
    const reload=new Store();
    assert.equal((await reload.collection('certificates').doc('original-cert').get()).data()?.uid,'original-uid');
    reload.db.close();
  }finally{store.db.close();rmSync(dir,{recursive:true,force:true});}
});
