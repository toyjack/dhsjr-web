import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// Every page is rendered on demand (no SSG/ISR, no fetch data cache), so no
// incremental cache is configured. Add an R2 incremental cache here if pages
// start using `revalidate` or `use cache`.
export default defineCloudflareConfig();
