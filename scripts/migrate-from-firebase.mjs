// One-off: copy every Firestore document and Firebase Auth user into the SQLite store.
// Usage (needs firebase-admin only for this run, not as a project dependency):
//   npm install --no-save firebase-admin@14.3.0
//   node scripts/migrate-from-firebase.mjs <service-account.json> [--dry-run]
// Passwords cannot be copied; imported users sign in through "Forgot password".
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { createHash } from 'node:crypto';

const [keyFile, flag] = process.argv.slice(2);
if (!keyFile) { console.error('Usage: node scripts/migrate-from-firebase.mjs <service-account.json> [--dry-run]'); process.exit(1); }
const dry = flag === '--dry-run';
const require = createRequire(import.meta.url);
const { cert, initializeApp } = require('firebase-admin/app');
const { getFirestore, Timestamp, GeoPoint, DocumentReference } = require('firebase-admin/firestore');
const { getAuth } = require('firebase-admin/auth');

const app = initializeApp({ credential: cert(JSON.parse(readFileSync(keyFile, 'utf8'))) });
const fs = getFirestore(app);

const plain = (v) => {
  if (v instanceof Timestamp) return v.toDate().toISOString();
  if (v instanceof GeoPoint) return { latitude: v.latitude, longitude: v.longitude };
  if (v instanceof DocumentReference) return v.path;
  if (Array.isArray(v)) return v.map(plain);
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, plain(x)]));
  return v;
};

const { getAdminDb } = await import('tsx/esm/api').then(async (t) => t.tsImport('../lib/db.ts', import.meta.url));
const db = getAdminDb();
const counts = {};

async function copyCollection(col, targetPath) {
  for (const doc of await col.get().then((s) => s.docs)) {
    const path = `${targetPath}/${doc.id}`;
    counts[targetPath] = (counts[targetPath] ?? 0) + 1;
    if (!dry) await db.doc(path).set(plain(doc.data()));
    for (const sub of await doc.ref.listCollections()) await copyCollection(sub, `${path}/${sub.id}`);
  }
}
for (const col of await fs.listCollections()) await copyCollection(col, col.id);

let token;
let users = 0;
do {
  const page = await getAuth(app).listUsers(1000, token);
  for (const u of page.users) {
    users++;
    if (dry || !u.email) continue;
    const email = u.email.trim().toLowerCase();
    await db.collection('authUsers').doc(u.uid).set({ email, passwordHash: null, emailVerified: u.emailVerified, createdAt: u.metadata.creationTime ? new Date(u.metadata.creationTime).toISOString() : new Date().toISOString(), importedFromFirebase: true });
    await db.collection('authEmails').doc(createHash('sha256').update(email).digest('hex')).set({ uid: u.uid });
  }
  token = page.pageToken;
} while (token);

console.log(dry ? 'DRY RUN, nothing written.' : 'Migration written.');
console.log('Firestore documents per collection:', counts);
console.log('Firebase Auth users:', users);
