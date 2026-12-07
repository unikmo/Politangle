import { createHmac } from 'node:crypto';
import { hostMailConfig, hostMailTransport, validEmail } from './host-mail';
import { getAdminDb } from './host-storage';
import type { ContactEnquiry } from './contact';

function destination() {return process.env.CONTACT_TO_EMAIL?.trim()||'';}
export function contactConfigured() {
  return Boolean(hostMailConfig() && validEmail(destination()));
}

export async function allowContact(request:Request) {
  // On Vercel this header is supplied by the platform, rather than a client-supplied chain.
  // Other deployments use one shared bucket unless a trusted proxy is configured.
  const ip=process.env.VERCEL==='1' ? request.headers.get('x-vercel-forwarded-for')?.split(',')[0].trim() || 'unknown' : 'shared';
  const identity=createHmac('sha256',process.env.CONTACT_RATE_SECRET || 'politangle-shared-contact-limit').update('contact-rate-v1\0'+ip).digest('hex');
  const now=Date.now(), hour=Math.floor(now/3600000), day=Math.floor(now/86400000);
  const db=getAdminDb();
  const perSource=db.collection('contactRateLimits').doc(`source-${identity}`);
  const global=db.collection('contactRateLimits').doc('daily');
  return db.runTransaction(async tx=>{
    const [sourceDoc,globalDoc]=await Promise.all([tx.get(perSource),tx.get(global)]);
    const source=sourceDoc.data(), total=globalDoc.data();
    const sourceCount=source?.window===hour ? Number(source.count)||0 : 0;
    const dailyCount=total?.window===day ? Number(total.count)||0 : 0;
    if (sourceCount>=5 || dailyCount>=50) return false;
    const expiresAt=new Date(now+2*86400000);
    tx.set(perSource,{window:hour,count:sourceCount+1,expiresAt});
    tx.set(global,{window:day,count:dailyCount+1,expiresAt});
    return true;
  });
}

export async function deliverContact(enquiry:ContactEnquiry) {
  const c=hostMailConfig();
  const to=destination();
  if(!c||!validEmail(to))throw new Error('Contact email is not configured');
  const transport=hostMailTransport(c);
  // Send only to the fixed private inbox; visitor input can never choose a recipient.
  // No autoresponse: the form cannot be used to email third parties.
  const result=await transport.sendMail({
    from:{name:'Politangle contact form',address:c.user},
    to, replyTo:{name:enquiry.name,address:enquiry.email},
    subject:`Politangle enquiry: ${enquiry.subject}`,
    text:`Name: ${enquiry.name}\nReply address: ${enquiry.email}\nLanguage: ${enquiry.locale}\nTopic: ${enquiry.subject}\n\n${enquiry.message}`,
  });
  if (!result.accepted?.length || result.rejected?.length) throw new Error('Delivery not accepted');
}
