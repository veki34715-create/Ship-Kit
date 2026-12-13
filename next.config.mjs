/** @type {import("next").NextConfig} */
const config = {
  // The workshop maintains its own instructions for coding agents.
  agentRules: false,
  experimental: { agentUpgrade: false },
  turbopack: { root: import.meta.dirname },
  outputFileTracingRoot: import.meta.dirname,
};

export default config;
