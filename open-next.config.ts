import { defineCloudflareConfig } from '@opennextjs/cloudflare';

// Preserve the existing Worker: no additional storage or paid image bindings.
export default defineCloudflareConfig({});
