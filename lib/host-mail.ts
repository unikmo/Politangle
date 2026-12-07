import nodemailer from 'nodemailer';

export const validEmail=(value:string)=>/^[^\s@<>\r\n]+@[^\s@<>\r\n]+\.[^\s@<>\r\n]+$/.test(value);

export function hostMailConfig(env:Readonly<Record<string,string|undefined>>=process.env) {
  const host=env.CONTACT_SMTP_HOST?.trim()||'';
  const user=env.CONTACT_SMTP_USER?.trim()||'';
  const password=env.CONTACT_SMTP_PASSWORD||'';
  const port=Number(env.CONTACT_SMTP_PORT||465);
  // Host Europe's cPanel supports a credentialless relay on this server only.
  const loopback=!password&&['localhost','127.0.0.1','::1'].includes(host);
  if(!host||!validEmail(user)||(!loopback&&!password)||!Number.isInteger(port)||port<1||port>65535)return null;
  return {host,user,password,port,loopback};
}
export function hostMailTransport(c:NonNullable<ReturnType<typeof hostMailConfig>>) {
  return nodemailer.createTransport({host:c.host,port:c.port,secure:c.port===465,
    ignoreTLS:c.loopback,requireTLS:!c.loopback&&c.port!==465,auth:c.loopback?undefined:{user:c.user,pass:c.password},
    connectionTimeout:8000,greetingTimeout:8000,socketTimeout:10000,disableFileAccess:true,disableUrlAccess:true});
}
