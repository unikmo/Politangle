import { getAdminDb } from '../lib/host-storage';
import { authDb } from '../lib/host-auth';
async function main(){
  const assessments=await getAdminDb().purgeExpired();
  const db=authDb(), now=Date.now();
  for(const name of ['sessions','tokens','limits'])db.prepare('DELETE FROM '+name+' WHERE expiry<=?').run(now);
  console.log('Expired assessments removed:',assessments);
}
main().catch(()=>{console.error('Data retention cleanup failed');process.exitCode=1;});
