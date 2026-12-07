# Politangle: Host Europe staging
This path creates an isolated Node build. It does not change the default Cloudflare build or deploy to a production hostname.

1. With Node 22 or newer, run `npm ci`, `npm audit --omit=dev --audit-level=high`, and `npm run verify:engine`.
2. Run `HOSTEUROPE_STANDALONE=1 NEXT_TELEMETRY_DISABLED=1 npx next build`. Calling Next directly intentionally skips the live Firebase prebuild check for a credential-free staging bundle only.
3. Copy `.next/standalone` to a private release directory. Copy `.next/static` into that directory under `.next/static`, and copy `public` to `public`. Don't package environment files, Git history, or research exports.
4. Start `server.js` on loopback with `HOSTNAME=127.0.0.1`, a free private `PORT`, `NODE_ENV=production`, and `COMMIT_REF` set to the exact source SHA. Confirm `/api/release-status` reports that commit and run `POLITANGLE_BASE_URL=http://127.0.0.1:<port> npm run verify:release`.
5. Before any public cutover, provision credentials only through a secure channel. Check Firebase connectivity using the approved release credentials, then test sign-in, a test school/class session, and contact email with approved test data. Verify anonymous routes, the editorial publication boundary, public HTTPS, and restart/recovery behavior. Credentials must never be embedded in the bundle or committed.

Keep Cloudflare live while staging. Document the existing Cloudflare custom-domain mapping before changing it, preserve mail/DNS records, and retain the Cloudflare deployment for rollback.
