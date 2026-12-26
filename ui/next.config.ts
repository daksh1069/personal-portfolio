import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Keep previously shared resume links working.
      { source: "/resume.pdf", destination: "/Kumar_Daksh_Resume.pdf", permanent: false },
    ];
  },
};

export default nextConfig;
