import type { NextConfig } from "next";

/**
 * View transitions: React `<ViewTransition>` works in the App Router without
 * a config flag (bundled React canary). Keep next.config free of undocumented
 * experimental keys that this Next version does not type.
 */
const nextConfig: NextConfig = {};

export default nextConfig;
