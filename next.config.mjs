import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

/** @type {import('next').NextConfig} */
const nextConfig = {};

export default nextConfig;

// Lets `next dev` read the Cloudflare bindings declared in wrangler.jsonc.
initOpenNextCloudflareForDev();
