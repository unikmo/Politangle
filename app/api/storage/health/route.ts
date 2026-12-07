import { NextResponse } from 'next/server';
import { getAdminDb } from '../../../../lib/host-storage';
import { authDb } from '../../../../lib/host-auth';
export const runtime='nodejs';
export const dynamic='force-dynamic';
export async function GET() {
  const headers={'Cache-Control':'no-store'};
  try {
    await getAdminDb().serial(()=>getAdminDb().db.prepare('SELECT 1 FROM documents LIMIT 0').all());
    authDb().prepare('SELECT 1 FROM users LIMIT 0').all();
    return NextResponse.json({ok:true},{headers});
  } catch { return NextResponse.json({ok:false},{status:503,headers}); }
}
